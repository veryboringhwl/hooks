import { SPOTIFY_VERSION } from "../env.js";
import { reportError } from "../runtime/report.js";
import { ModuleInstance } from "./instance.js";
import { ModuleManager } from "./manager.js";
import { compare, matches, parse } from "./semver.js";

import type {
  CatalogVersion,
  Metadata,
  ModuleIdentifier,
  ModuleRecord,
  Version,
  VersionRecord
} from "./types.js";

function isWithin(identifier: ModuleIdentifier, ancestor: ModuleIdentifier): boolean {
  return identifier === ancestor || identifier.startsWith(`${ancestor}/`);
}

export abstract class ModuleNode<C extends ModuleNode<C>> {
  public readonly instances = new Map<Version, ModuleInstance>();

  constructor(
    public parent: ModuleNode<any> | null,
    protected children: Record<ModuleIdentifier, C>,
    private readonly identifier: ModuleIdentifier
  ) {
    this.parent?.adopt(this as unknown as C);
  }

  public getIdentifier(): ModuleIdentifier {
    return this.identifier;
  }

  public getRoot(): RootModule {
    return this.parent ? this.parent.getRoot() : (this as unknown as RootModule);
  }

  public getDescendant(identifier: ModuleIdentifier): C | null {
    for (const child of this.getChildren()) {
      if (identifier === child.getIdentifier()) {
        return child;
      }

      if (identifier.startsWith(`${child.getIdentifier()}/`)) {
        return child.getDescendant(identifier);
      }
    }

    return null;
  }

  public getParentFor(identifier: ModuleIdentifier): ModuleNode<C> {
    for (const child of this.getChildren()) {
      if (identifier.startsWith(`${child.getIdentifier()}/`)) {
        return child.getParentFor(identifier);
      }
    }

    return this;
  }

  public async getDescendantOrNew(identifier: ModuleIdentifier): Promise<C> {
    return this.getDescendant(identifier) ?? (await this.newDescendant(identifier, { v: {} }));
  }

  public async newDescendant(
    identifier: ModuleIdentifier,
    stored: ModuleRecord,
    fromVault = false
  ): Promise<C> {
    if (identifier === this.getIdentifier()) {
      throw new Error(`Module '${identifier}' cannot be its own descendant`);
    }

    if (this.getDescendant(identifier)) {
      throw new Error(`Module '${identifier}' already exists`);
    }

    const parent = this.getParentFor(identifier) as unknown as ModuleNode<Module>;
    const descendant = new Module(
      parent,
      {},
      identifier,
      fromVault ? (stored.enabled ?? null) : null
    ) as unknown as C;

    const descendantNode = descendant as unknown as ModuleNode<Module>;

    for (const child of [...parent.getChildren()]) {
      if (
        child.getIdentifier() !== descendantNode.getIdentifier() &&
        isWithin(child.getIdentifier(), identifier)
      ) {
        parent.removeChild(child.getIdentifier());
        descendantNode.adopt(child);
      }
    }

    return (await descendantNode.init(stored.v, fromVault)) as unknown as C;
  }

  public async init(versions: Record<Version, VersionRecord>, fromVault: boolean): Promise<this> {
    await Promise.all(
      Object.entries(versions).map(([version, record]) =>
        this.instances.has(version) ? undefined : this.newInstance(version, record, fromVault)
      )
    );

    return this;
  }

  public async initCatalog(versions: Record<Version, CatalogVersion>): Promise<this> {
    await Promise.all(
      Object.entries(versions).map(([version, record]) =>
        this.instances.has(version)
          ? undefined
          : this.newInstance(version, { ...record, installed: false }, false)
      )
    );

    return this;
  }

  public abstract newInstance(
    version: Version,
    record: VersionRecord,
    fromVault?: boolean
  ): Promise<ModuleInstance>;

  public abstract getEnabledVersion(): Version | null;

  public getEnabledInstance(): ModuleInstance | null {
    const version = this.getEnabledVersion();
    return version ? (this.instances.get(version) ?? null) : null;
  }

  public removeChild(identifier: ModuleIdentifier): void {
    delete this.children[identifier];
  }

  public getChildren(): C[] {
    return Object.values(this.children);
  }

  public *getDescendantsByDepth(): Generator<C> {
    for (const child of this.getChildren()) {
      yield child;
      yield* child.getDescendantsByDepth();
    }
  }

  public *getDescendantsByBreadth(): Generator<C> {
    const queue: Array<ModuleNode<C>> = [this];

    for (let index = 0; index < queue.length; index += 1) {
      const node = queue[index]!;
      for (const child of node.getChildren()) {
        yield child;
        queue.push(child);
      }
    }
  }

  protected adopt(child: C): void {
    this.children[child.getIdentifier()] = child;
    child.parent = this as unknown as ModuleNode<any>;
  }
}

export class Module extends ModuleNode<Module> {
  constructor(
    parent: ModuleNode<Module>,
    children: Record<ModuleIdentifier, Module>,
    identifier: ModuleIdentifier,
    public enabled: Version | null
  ) {
    super(parent, children, identifier);
  }

  public override getEnabledVersion(): Version | null {
    return this.enabled;
  }

  public reconcileEnabled(): void {
    if (this.enabled === null || this.instances.get(this.enabled)?.isInstalled() === true) {
      return;
    }

    const version = this.enabled;
    this.enabled = null;
    reportError(
      `Instantiating module '${this.getIdentifier()}'`,
      new Error(`enabled version '${version}' is not installed; the module is disabled`)
    );
  }

  public override async newInstance(
    version: Version,
    { artifacts, installed, checksum }: VersionRecord,
    fromVault = false
  ): Promise<ModuleInstance> {
    if (this.instances.has(version)) {
      throw new Error(`Module '${this.getIdentifier()}' already has version '${version}'`);
    }

    const instance = new ModuleInstance(
      this,
      version,
      null,
      artifacts,
      checksum,
      fromVault,
      installed
    );

    this.instances.set(version, instance);

    if (instance.isEnabled()) {
      await instance.onEnable();
    }

    return instance;
  }

  public canEnable(instance: ModuleInstance): boolean {
    const enabled = this.getEnabledInstance();
    return (
      instance.isInstalled() && !instance.isEnabled() && (!enabled || this.canDisable(enabled))
    );
  }

  public async enable(instance: ModuleInstance): Promise<boolean> {
    return (
      (await instance.transition.run(async () => {
        try {
          await this.#enableDependencies(instance, new Set());
        } catch (error) {
          reportError(`Enabling dependencies of '${instance.getIdentifier()}'`, error);
          return false;
        }

        if (!this.canEnable(instance)) {
          return false;
        }

        const ok = await ModuleManager.enable(instance);
        if (ok) {
          await this.forceEnable(instance);
        }

        return ok;
      })) ?? false
    );
  }

  async #enableDependencies(
    instance: ModuleInstance,
    visiting: Set<ModuleIdentifier>
  ): Promise<void> {
    await instance.ensureMetadata();

    const identifier = instance.getIdentifier();
    if (visiting.has(identifier)) {
      throw new Error(`Dependency cycle detected while enabling '${identifier}'`);
    }

    visiting.add(identifier);

    try {
      for (const [depIdentifier, range] of Object.entries(instance.metadata?.dependencies ?? {})) {
        const module = this.getRoot().getDescendant(depIdentifier);

        if (!module) {
          throw new Error(`Dependency '${depIdentifier}' of '${identifier}' is not installed`);
        }

        if (module.getEnabledInstance()) {
          continue;
        }

        const candidate = [...module.instances.values()]
          .filter((entry) => entry.isInstalled() && matches(entry.getVersion(), range))
          .sort((left, right) => compare(parse(left.getVersion()), parse(right.getVersion())))
          .at(-1);

        if (!candidate) {
          throw new Error(
            `Dependency '${depIdentifier}' of '${identifier}' has no installed version satisfying '${range}'`
          );
        }

        await module.#enableDependencies(candidate, visiting);

        if (!module.canEnable(candidate)) {
          throw new Error(
            `Dependency '${depIdentifier}' of '${identifier}' cannot be enabled at version '${candidate.getVersion()}'`
          );
        }

        if (!(await ModuleManager.enable(candidate))) {
          throw new Error(`Dependency '${depIdentifier}' of '${identifier}' could not be enabled`);
        }

        await module.forceEnable(candidate);
      }
    } finally {
      visiting.delete(identifier);
    }
  }

  public async forceEnable(instance: ModuleInstance): Promise<void> {
    this.enabled = instance.getVersion();
    await instance.onEnable();
  }

  public canDisable(instance: ModuleInstance): boolean {
    return instance.isEnabled() && !instance.isLoaded();
  }

  public async disable(cascade = false): Promise<boolean> {
    const enabled = this.getEnabledInstance();
    if (!enabled) {
      return false;
    }

    return (
      (await enabled.transition.run(async () => {
        if (!this.canDisable(enabled)) {
          return false;
        }

        try {
          await this.unloadLoadedChildren();
        } catch (error) {
          reportError(`Unloading children of '${this.getIdentifier()}'`, error);
          return false;
        }

        const ok = await ModuleManager.disable(this, cascade);
        if (ok) {
          this.forceDisable();
        }

        return ok;
      })) ?? false
    );
  }

  private async unloadLoadedChildren(): Promise<void> {
    for (const child of Object.values(this.children)) {
      await child.unloadLoadedChildren();
      const instance = child.getEnabledInstance();
      if (instance?.isLoaded()) {
        const unloaded = await instance.unload();
        if (!unloaded && instance.isLoaded()) {
          throw new Error(`child '${instance.getIdentifier()}' could not be unloaded`);
        }
      }
    }
  }

  public forceDisable(): void {
    this.enabled = null;
    this.children = {};
  }
}

export class RootModule extends ModuleNode<Module> {
  public static readonly INSTANCE = new RootModule();

  private constructor() {
    super(null, {}, "");

    Object.freeze(this.instances);

    const spotify = new Module(this, {}, "Spotify", SPOTIFY_VERSION);
    const metadata: Metadata = {
      name: "Spotify",
      tags: ["internal", "builtin"],
      version: SPOTIFY_VERSION,
      authors: ["Spotify"],
      description: "Builtin Spotify runtime module for version dependency constraints.",
      entries: {},
      dependencies: {},
      hasVault: false
    };

    const instance = new ModuleInstance(spotify, SPOTIFY_VERSION, metadata, [], "", true, true);

    spotify.instances.set(SPOTIFY_VERSION, instance);
    instance.forceLoad();
  }

  public override getEnabledVersion(): null {
    return null;
  }

  public override newInstance(): Promise<never> {
    throw new Error("RootModule cannot have instances");
  }
}
