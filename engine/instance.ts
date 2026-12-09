import { SPOTIFY_VERSION_VALID } from "../env.js";
import { deleteIssues, updateHealth } from "../health.js";
import { canApplyPatches } from "../patch.js";
import { fetchJson, fetchOptionalJson } from "../runtime/fetch.js";
import { clearDiagnostic, showDiagnostic } from "../runtime/overlay.js";
import { proxy } from "../runtime/proxy.js";
import { reportError } from "../runtime/report.js";
import { startTiming } from "../runtime/scheduler.js";
import { ModuleScope } from "../runtime/scope.js";
import { adoptStyleSheet, releaseStyleSheet } from "../runtime/stylesheets.js";
import { Transition } from "../runtime/transition.js";
import { adviseModuleUnload, getUnloadLifecycleAdvice } from "./advice.js";
import { blacklistAvailable, cachedBlacklist, filterBlocked } from "./blacklist.js";
import { ModuleManager } from "./manager.js";
import { matches } from "./semver.js";
import { validateMetadata, validateVault } from "./validate.js";

import type { LifecycleAdvice } from "../lifecycleAdvice.js";
import type { NoticeAction } from "../runtime/overlay.js";
import type { Module } from "./tree.js";
import type {
  CSSIndex,
  IndexPatchFn,
  IndexPreloadFn,
  JSIndex,
  LoadContext,
  Metadata,
  PatchContext,
  ModuleIdentifier,
  StoreIdentifier,
  Version
} from "./types.js";

interface PatchEntryIndex {
  preload?: IndexPreloadFn;
  patches?: IndexPatchFn;
  disposableStack: AsyncDisposableStack;
}

export class ModuleInstance {
  public readonly transition = new Transition();
  public metadata: Metadata | null;

  #loaded = false;
  #patchesLoaded = false;
  #requiresReload = false;
  #jsIndex: JSIndex | null = null;
  #patchIndex: PatchEntryIndex | null = null;
  #patchIndexPromise: Promise<PatchEntryIndex | null> | null = null;
  #cssIndex: CSSIndex | null = null;
  #cssApplied = false;
  #jsIndexPromise: Promise<JSIndex | null> | null = null;
  #cssIndexPromise: Promise<CSSIndex | null> | null = null;
  #loadTask: Promise<boolean> | null = null;
  #unloadTask: Promise<boolean> | null = null;
  #patchesTask: Promise<boolean> | null = null;
  #metadataTask: Promise<void> | null = null;
  #generation = 0;
  #scope: ModuleScope | null = null;
  #dependants = new Set<ModuleInstance>();

  constructor(
    private readonly module: Module,
    private readonly version: Version,
    metadata: Metadata | null,
    public artifacts: string[],
    public checksum: string,
    private fromVault: boolean,
    private installed: boolean
  ) {
    this.metadata = metadata;
  }

  public getVersion(): Version {
    return this.version;
  }

  public getModule(): Module {
    return this.module;
  }

  public getModuleIdentifier(): ModuleIdentifier {
    return this.module.getIdentifier();
  }

  public getIdentifier(): StoreIdentifier {
    return `${this.getModuleIdentifier()}@${this.version}`;
  }

  public getRemoteArtifactURL(): string | null {
    return this.artifacts[0] ?? null;
  }

  public getRemoteMetadataURL(): string | null {
    const artifact = this.getRemoteArtifactURL();
    if (!artifact) {
      return null;
    }

    const url = new URL(artifact);
    if (url.pathname.endsWith(".zip")) {
      url.pathname = `${url.pathname.slice(0, -4)}.metadata.json`;
    }
    return url.toString();
  }

  public getLocalMetadataURL(): string | null {
    if (!this.installed) {
      return null;
    }

    return `/store/${this.getModuleIdentifier()}/${this.version}/metadata.json`;
  }

  public getMetadataURL(): string | null {
    return this.getLocalMetadataURL() ?? this.getRemoteMetadataURL();
  }

  public getRelPath(relative: string): string | null {
    if (!this.installed || !this.isEnabled()) {
      return null;
    }

    return `/modules/${this.getModuleIdentifier()}/${relative.replace(/^\.?\//, "")}`;
  }

  public isLocal(): boolean {
    const artifact = this.artifacts[0];
    return artifact === undefined || !/^https?:\/\//i.test(artifact);
  }

  public isInstalled(): boolean {
    return this.installed;
  }

  public isEnabled(): boolean {
    return this.installed && this.version === this.module.getEnabledVersion();
  }

  public isLoaded(): boolean {
    return this.#loaded;
  }

  public get scope(): ModuleScope {
    if (!this.#scope) {
      this.#scope = new ModuleScope(this.getIdentifier());
    }

    return this.#scope;
  }

  public canLoad(): boolean {
    return this.isEnabled() && !this.#loaded && !this.#requiresReload;
  }

  public getPageReloadAdvice(): LifecycleAdvice | null {
    return this.#requiresReload ? getUnloadLifecycleAdvice(this) : null;
  }

  public requiresClientReload(seen = new Set<ModuleInstance>()): boolean {
    if (seen.has(this)) {
      return false;
    }

    seen.add(this);

    if (this.#requiresReload || (this.#scope?.hasFactoryPatches ?? false)) {
      return true;
    }

    for (const dependant of this.#dependants) {
      if (dependant.isLoaded() && dependant.requiresClientReload(seen)) {
        return true;
      }
    }

    return false;
  }

  public canUnload(): boolean {
    return this.#loaded;
  }

  public canForget(): boolean {
    return this.fromVault && !this.installed;
  }

  public canUninstall(): boolean {
    return this.installed && !this.isEnabled();
  }

  public async ensureMetadata(): Promise<void> {
    if (this.metadata) {
      return;
    }

    this.#metadataTask ??= this.#fetchMetadata().finally(() => {
      this.#metadataTask = null;
    });

    return this.#metadataTask;
  }

  async #fetchMetadata(): Promise<void> {
    const url = this.getMetadataURL();
    if (!url) {
      throw new Error(`No metadata URL for module '${this.getIdentifier()}'`);
    }

    const request = /^https?:\/\//.test(url) ? proxy(url) : url;
    this.metadata = validateMetadata(await fetchJson<unknown>(request), this.getIdentifier());
  }

  public async onEnable(): Promise<void> {
    if (!this.installed) {
      return;
    }

    await this.ensureMetadata();
    await this.loadProviders();
  }

  public async loadProviders(): Promise<void> {
    if (!this.metadata?.hasVault) {
      return;
    }

    if (!blacklistAvailable()) {
      reportError(
        `Loading providers for '${this.getIdentifier()}'`,
        new Error("the revocation feed is unavailable and no cached copy exists")
      );
      return;
    }

    const path = this.getRelPath("vault.json");
    if (!path) {
      return;
    }

    const raw = await fetchOptionalJson<unknown>(path, { quiet: true });
    const vault = raw === null ? { modules: {} } : validateVault(raw);
    const prefix = this.getModuleIdentifier();

    const blacklist = cachedBlacklist();

    await Promise.all(
      Object.entries(vault.modules)
        .filter(([identifier]) => identifier.startsWith(`${prefix}/`))
        .map(async ([identifier, stored]) => {
          const filtered = filterBlocked(identifier, stored, blacklist);
          if (filtered === null) {
            return;
          }

          const module = await this.module.getDescendantOrNew(identifier);
          await module.init(filtered.v, false);

          const enabled = module.getEnabledVersion();
          if (enabled !== null && !module.instances.has(enabled)) {
            reportError(
              `Loading provider '${identifier}'`,
              new Error(`enabled version '${enabled}' is not present in the vault`)
            );
            module.enabled = null;
          }
        })
    );
  }

  public loadPatches(): Promise<boolean> {
    if (this.#requiresReload) {
      return Promise.reject(this.#pageReloadError());
    }

    if (this.#patchesLoaded) {
      return Promise.resolve(true);
    }

    if (this.#patchesTask) {
      return this.#patchesTask;
    }

    this.#patchesTask = this.transition
      .run(async () => {
        if (this.#patchesLoaded) {
          return true;
        }

        if (!this.isEnabled()) {
          throw new Error(`Module '${this.getIdentifier()}' is not enabled`);
        }

        await this.#assertDependencyGraph();
        await this.#loadPatchesUnlocked();
        return true;
      })
      .catch((error: unknown) => {
        showDiagnostic(`patches for '${this.getIdentifier()}'`, error, {
          actions: this.#recoveryActions()
        });
        return false;
      })
      .finally(() => {
        this.#patchesTask = null;
      });

    return this.#patchesTask;
  }

  public loadCss(): Promise<boolean> {
    return this.transition.run(async () => {
      if (this.#cssApplied) {
        return true;
      }

      const index = await this.#loadCssIndex();
      if (!index) {
        return false;
      }

      await this.#applyCssUnlocked();
      return true;
    });
  }

  public async load(): Promise<boolean> {
    if (this.#loadTask) {
      return this.#loadTask;
    }

    if (this.#loaded) {
      return true;
    }

    if (this.#requiresReload) {
      this.#failRequiresReload();
      return false;
    }

    await this.transition.wait();
    if (this.#loaded) {
      return true;
    }

    this.#loadTask ??= this.transition
      .run(async () => {
        const id = this.getIdentifier();
        const startedAt = performance.now();
        let endLoad: (() => void) | null = null;

        try {
          if (!this.canLoad()) {
            return this.#loaded;
          }

          if (
            !this.#patchesLoaded &&
            (this.metadata?.entries.patches !== undefined ||
              this.metadata?.entries.preload !== undefined) &&
            !canApplyPatches()
          ) {
            throw new Error(
              `'${this.getIdentifier()}' has patches or a preload and the page has already executed Spotify modules; reload the client`
            );
          }

          await this.#assertDependencyGraph();

          try {
            const endDeps = startTiming(`module:${id}:deps`);

            try {
              await this.#loadPatchesUnlocked();
              await this.#loadDependenciesUnlocked();
            } finally {
              endDeps();
            }

            this.scope.beginLoad();
            endLoad = startTiming(`module:${id}:load`);

            const cssIndex = this.#loadCssIndex();
            const jsIndex = this.#loadJsIndex();
            void cssIndex.catch(() => undefined);
            void jsIndex.catch(() => undefined);

            try {
              await Promise.all([cssIndex, jsIndex]);
              await Promise.all([this.#applyCssUnlocked(), this.#applyJsUnlocked()]);
              this.#loaded = true;
              clearDiagnostic(`module '${id}'`);
              deleteIssues(`Loading '${id}'`);
              deleteIssues(`Loading patches for '${id}'`);
              deleteIssues(`module '${id}'`);
              deleteIssues(`Reloading '${this.getModuleIdentifier()}'`);
              deleteIssues(`Reloading '${id}'`);
              deleteIssues(`diagnostic:module '${id}'`);
              updateHealth(`module:${id}`, {
                kind: "readiness",
                name: id,
                status: "ok",
                matches: 1,
                changes: 1,
                detail: `loaded in ${Math.round(performance.now() - startedAt)}ms`,
                replace: true
              });
              return true;
            } finally {
              endLoad();
            }
          } catch (error) {
            await this.#rollbackLoad();
            throw error;
          }
        } finally {
          endLoad?.();
        }
      })
      .catch((error: unknown) => {
        const id = this.getIdentifier();
        showDiagnostic(`module '${id}'`, error, { actions: this.#recoveryActions() });
        updateHealth(`module:${id}`, {
          kind: "readiness",
          name: id,
          status: "error",
          matches: 1,
          errors: 1,
          detail: error instanceof Error ? error.message : String(error),
          lastError: error,
          replace: true
        });
        return false;
      })
      .finally(() => {
        this.#loadTask = null;
      });

    return this.#loadTask;
  }

  public async reload(): Promise<boolean> {
    await this.#loadTask;
    await this.#unloadTask;

    if (this.requiresClientReload()) {
      this.#failRequiresReload();
      return false;
    }

    const dependants = this.#collectLoadedDependants();

    if (this.#loaded && !(await this.unload())) {
      return false;
    }

    if (!(await this.load())) {
      return false;
    }

    let reloaded = true;

    for (const dependant of dependants) {
      if (dependant.isLoaded()) {
        continue;
      }

      if (!(await dependant.load())) {
        reportError(
          `Reloading dependant '${dependant.getIdentifier()}'`,
          new Error("Dependant could not be loaded")
        );
        reloaded = false;
      }
    }

    return reloaded;
  }

  #collectLoadedDependants(): ModuleInstance[] {
    const result: ModuleInstance[] = [];
    const seen = new Set<ModuleInstance>();
    const queue = [...this.#dependants];

    for (let index = 0; index < queue.length; index++) {
      const instance = queue[index];

      if (!instance || seen.has(instance)) {
        continue;
      }

      seen.add(instance);

      if (!instance.isLoaded()) {
        continue;
      }

      result.push(instance);
      queue.push(...instance.#dependants);
    }

    return result;
  }

  public async unload(): Promise<boolean> {
    if (this.#unloadTask) {
      return this.#unloadTask;
    }

    await this.transition.wait();
    if (!this.#loaded) {
      return false;
    }

    this.#unloadTask ??= this.transition
      .run(async () => {
        if (!this.#loaded) {
          return false;
        }

        const reloadAdvice = this.requiresClientReload() ? getUnloadLifecycleAdvice(this) : null;

        await this.#unloadUnlocked(new Set());

        if (reloadAdvice !== null) {
          adviseModuleUnload(this, reloadAdvice);
        }

        return true;
      })
      .catch((error: unknown) => {
        reportError(`Unloading '${this.getIdentifier()}'`, error);
        return false;
      })
      .finally(() => {
        this.#unloadTask = null;
      });

    return this.#unloadTask;
  }

  public installFromCatalog(): Promise<this | null> {
    return this.transition.run(async () => {
      if (this.installed) {
        return this;
      }

      if (!(await ModuleManager.install(this))) {
        return null;
      }

      this.forceInstall();
      return this;
    });
  }

  public uninstall(): Promise<this | null> {
    return this.transition.run(async () => {
      if (!this.canUninstall()) {
        return null;
      }

      if (!(await ModuleManager.uninstall(this))) {
        return null;
      }

      this.forceUninstall();
      return this;
    });
  }

  public forget(): Promise<this | null> {
    return this.transition.run(async () => {
      if (!this.canForget()) {
        return null;
      }

      if (!(await ModuleManager.forget(this))) {
        return null;
      }

      this.forceForget();
      return this;
    });
  }

  public markStored(): void {
    this.fromVault = true;
  }

  public forceInstall(): void {
    this.markStored();
    this.installed = true;
  }

  public forceUninstall(): void {
    this.installed = false;
  }

  public forceForget(): void {
    this.fromVault = false;
  }

  public forceLoad(): void {
    this.#loaded = true;
  }

  async #assertDependencyGraph(visiting = new Set<ModuleInstance>()): Promise<void> {
    await this.ensureMetadata();

    const dependencies = this.#dependencies();
    if (dependencies.length > 0 && !SPOTIFY_VERSION_VALID) {
      throw new Error(
        `Cannot check dependencies for '${this.getIdentifier()}': the Spotify version is missing from the user agent`
      );
    }

    if (visiting.has(this)) {
      throw new Error(`Dependency cycle detected at '${this.getIdentifier()}'`);
    }

    visiting.add(this);

    try {
      for (const [identifier, range] of dependencies) {
        const dependency = this.#resolveDependency(identifier);
        if (!matches(dependency.getVersion(), range)) {
          throw new Error(
            `Dependency '${identifier}' version '${dependency.getVersion()}' does not satisfy '${range}'`
          );
        }

        await dependency.#assertDependencyGraph(visiting);
      }

      for (const identifier of this.metadata?.incompatible ?? []) {
        const other = this.module.getRoot().getDescendant(identifier)?.getEnabledInstance();
        if (other) {
          throw new Error(
            `Module '${this.getIdentifier()}' is incompatible with '${other.getIdentifier()}', which is enabled`
          );
        }
      }
    } finally {
      visiting.delete(this);
    }
  }

  #dependencies(): Array<[ModuleIdentifier, string]> {
    return Object.entries(this.metadata?.dependencies ?? {});
  }

  #resolveDependency(identifier: ModuleIdentifier): ModuleInstance {
    const module = this.module.getRoot().getDescendant(identifier);

    if (!module) {
      throw new Error(`Dependency '${identifier}' of '${this.getIdentifier()}' is not installed`);
    }

    const instance = module.getEnabledInstance();

    if (!instance) {
      const installed = [...module.instances.keys()];
      throw new Error(
        installed.length === 0
          ? `Dependency '${identifier}' of '${this.getIdentifier()}' has no installed version`
          : `Dependency '${identifier}' of '${this.getIdentifier()}' is installed (${installed.join(", ")}) but not enabled`
      );
    }

    return instance;
  }

  public getSuggested(): readonly ModuleIdentifier[] {
    return this.metadata?.suggested ?? [];
  }

  public getIncompatible(): readonly ModuleIdentifier[] {
    return this.metadata?.incompatible ?? [];
  }

  async #loadPatchesUnlocked(): Promise<void> {
    if (this.#requiresReload) {
      throw this.#pageReloadError();
    }

    if (this.#patchesLoaded) {
      return;
    }

    const id = this.getIdentifier();
    const dependencies = this.#dependencies();

    for (const [identifier] of dependencies) {
      const dependency = this.#resolveDependency(identifier);
      if (!(await dependency.loadPatches())) {
        throw new Error(`Dependency '${identifier}' patches could not be loaded`);
      }
    }

    const index = await this.#loadPatchEntryIndex();
    if (index) {
      const context: PatchContext = { module: this, scope: this.scope };

      await Promise.all([
        (async () => {
          if (!index.preload) {
            return;
          }

          const endPreload = startTiming(`module:${id}:preload`);
          try {
            const dispose = await index.preload(context);
            if (dispose) {
              index.disposableStack.defer(dispose);
            }
          } finally {
            endPreload();
          }
        })(),
        (async () => {
          if (!index.patches) {
            return;
          }

          const endPatch = startTiming(`module:${id}:patches`);
          try {
            await index.patches(context);
          } finally {
            endPatch();
          }
        })()
      ]);
    }

    this.#patchesLoaded = true;
  }

  async #loadDependenciesUnlocked(): Promise<void> {
    for (const [identifier] of this.#dependencies()) {
      const dependency = this.#resolveDependency(identifier);
      dependency.#dependants.add(this);

      if (!dependency.isLoaded()) {
        const loaded = await dependency.load();
        if (!loaded && !dependency.isLoaded()) {
          throw new Error(`Dependency '${identifier}' could not be loaded`);
        }
      }
    }
  }

  async #applyCssUnlocked(): Promise<void> {
    if (this.#cssApplied) {
      return;
    }

    const index = await this.#loadCssIndex();
    if (!index) {
      return;
    }

    if (index.disposableStack.disposed) {
      throw new Error(`Stylesheet for '${this.getIdentifier()}' was disposed before use`);
    }

    const endTiming = startTiming(`module:${this.getIdentifier()}:css`);
    adoptStyleSheet(index.default);
    index.disposableStack.defer(() => releaseStyleSheet(index.default));
    this.#cssApplied = true;
    endTiming();
  }

  async #applyJsUnlocked(): Promise<void> {
    const index = await this.#loadJsIndex();
    if (!index) {
      return;
    }

    if (index.disposableStack.disposed) {
      throw new Error(`Entry point for '${this.getIdentifier()}' was disposed before use`);
    }

    const context: LoadContext = { module: this, scope: this.scope };
    const dispose = await index.load?.(context);
    if (dispose) {
      index.disposableStack.defer(dispose);
    }
  }

  async #unloadUnlocked(visiting: Set<ModuleInstance>): Promise<void> {
    if (!this.#loaded) {
      return;
    }

    if (visiting.has(this)) {
      throw new Error(`Dependant cycle detected at '${this.getIdentifier()}'`);
    }

    visiting.add(this);

    try {
      for (const dependant of [...this.#dependants]) {
        if (dependant.isLoaded()) {
          const unloaded = await dependant.unload();
          if (!unloaded && dependant.isLoaded()) {
            throw new Error(`Dependant '${dependant.getIdentifier()}' could not be unloaded`);
          }
        }
      }

      for (const [identifier] of this.#dependencies()) {
        this.#resolveDependency(identifier).#dependants.delete(this);
      }

      this.#loaded = false;
      const scope = this.#scope;
      this.#requiresReload = scope?.hasFactoryPatches ?? false;
      this.#scope = null;

      const jsStack = this.#jsIndex?.disposableStack;
      const patchStack = this.#patchIndex?.disposableStack;
      const cssStack = this.#cssIndex?.disposableStack;
      this.#cssApplied = false;
      this.#resetJsIndex();
      this.#resetPatchIndex();
      this.#resetCssIndex();

      await scope?.dispose(`module '${this.getIdentifier()}' unloaded`);

      if (jsStack && !jsStack.disposed) {
        await jsStack.disposeAsync();
      }

      if (patchStack && !patchStack.disposed) {
        await patchStack.disposeAsync();
      }

      if (cssStack && !cssStack.disposed) {
        await cssStack.disposeAsync();
      }
    } finally {
      visiting.delete(this);
    }
  }

  async #rollbackLoad(): Promise<void> {
    this.#loaded = false;
    const scope = this.#scope;
    this.#scope = null;
    if (scope?.hasFactoryPatches) {
      this.#requiresReload = true;
    }

    for (const [identifier] of this.#dependencies()) {
      try {
        this.#resolveDependency(identifier).#dependants.delete(this);
      } catch (error) {
        reportError(`Cleaning dependency '${identifier}' for '${this.getIdentifier()}'`, error);
      }
    }

    const stacks = [
      this.#jsIndex?.disposableStack,
      this.#patchIndex?.disposableStack,
      this.#cssIndex?.disposableStack
    ];
    this.#cssApplied = false;
    this.#resetJsIndex();
    this.#resetPatchIndex();
    this.#resetCssIndex();

    try {
      await scope?.dispose(`failed load of '${this.getIdentifier()}'`);
    } catch (error) {
      reportError(`Disposing failed load of '${this.getIdentifier()}'`, error);
    }

    for (const stack of stacks) {
      if (stack && !stack.disposed) {
        try {
          await stack.disposeAsync();
        } catch (error) {
          reportError(`Disposing failed load of '${this.getIdentifier()}'`, error);
        }
      }
    }
  }

  #recoveryActions(): NoticeAction[] {
    const module = this.getModuleIdentifier();
    return [
      {
        label: `Disable ${module}`,
        onClick: () => {
          void this.getModule()
            .disable(true)
            .then(
              (disabled) => {
                if (disabled) {
                  document.location.reload();
                }
              },
              (error: unknown) => {
                showDiagnostic(`disabling '${module}'`, error);
              }
            );
        }
      },
      { label: "Reload", onClick: () => document.location.reload(), primary: true }
    ];
  }

  #pageReloadError(): Error {
    return new Error(
      `'${this.getIdentifier()}' registered patches; reload the page to load it again`
    );
  }

  #failRequiresReload(): void {
    const id = this.getIdentifier();
    const error = this.#pageReloadError();

    showDiagnostic(`module '${id}'`, error, { actions: this.#recoveryActions() });
    updateHealth(`module:${id}`, {
      kind: "readiness",
      name: id,
      status: "error",
      matches: 1,
      errors: 1,
      detail: error.message,
      lastError: error,
      replace: true
    });
  }

  #loadPatchEntryIndex(): Promise<PatchEntryIndex | null> {
    if (this.#patchIndex) {
      return Promise.resolve(this.#patchIndex);
    }

    this.#patchIndexPromise ??= (async () => {
      const patchesEntry = this.metadata?.entries.patches;
      const preloadEntry = this.metadata?.entries.preload;
      if (!patchesEntry && !preloadEntry) {
        return null;
      }

      const loadEntry = async (
        entry: string | undefined
      ): Promise<Record<string, unknown> | null> => {
        if (!entry) {
          return null;
        }

        const path = this.getRelPath(entry);
        if (!path) {
          throw new Error(`Module '${this.getIdentifier()}' is not installed and enabled`);
        }

        return (await import(`${path}?rev=${this.#generation++}`)) as Record<string, unknown>;
      };

      const [preloadNamespace, patchesNamespace] = await Promise.all([
        loadEntry(preloadEntry),
        loadEntry(patchesEntry)
      ]);

      const preload = preloadNamespace?.["default"];
      const patches = patchesNamespace?.["default"];

      if (preloadNamespace && typeof preload !== "function") {
        throw new TypeError(
          `Module '${this.getIdentifier()}' preload entry '${preloadEntry}' has no default function export`
        );
      }

      if (patchesNamespace && typeof patches !== "function") {
        throw new TypeError(
          `Module '${this.getIdentifier()}' patches entry '${patchesEntry}' has no default function export`
        );
      }

      const index: PatchEntryIndex = {
        ...(typeof preload === "function" ? { preload: preload as IndexPreloadFn } : {}),
        ...(typeof patches === "function" ? { patches: patches as IndexPatchFn } : {}),
        disposableStack: new AsyncDisposableStack()
      };

      this.#patchIndex = index;
      return index;
    })().catch((error: unknown) => {
      this.#patchIndexPromise = null;
      throw error;
    });

    return this.#patchIndexPromise;
  }

  #loadJsIndex(): Promise<JSIndex | null> {
    if (this.#jsIndex) {
      return Promise.resolve(this.#jsIndex);
    }

    this.#jsIndexPromise ??= (async () => {
      const entry = this.metadata?.entries.js;
      if (!entry) {
        return null;
      }

      const path = this.getRelPath(entry);
      if (!path) {
        throw new Error(`Module '${this.getIdentifier()}' is not installed and enabled`);
      }

      const namespace = (await import(`${path}?rev=${this.#generation++}`)) as Record<
        string,
        unknown
      >;
      const index = Object.assign({}, namespace, {
        disposableStack: new AsyncDisposableStack()
      }) as unknown as JSIndex;

      this.#jsIndex = index;
      return index;
    })().catch((error: unknown) => {
      this.#jsIndexPromise = null;
      throw error;
    });

    return this.#jsIndexPromise;
  }

  #loadCssIndex(): Promise<CSSIndex | null> {
    if (this.#cssIndex) {
      return Promise.resolve(this.#cssIndex);
    }

    this.#cssIndexPromise ??= (async () => {
      const entry = this.metadata?.entries.css;
      if (!entry) {
        return null;
      }

      const path = this.getRelPath(entry);
      if (!path) {
        throw new Error(`Module '${this.getIdentifier()}' is not installed and enabled`);
      }

      const namespace = (await import(`${path}?rev=${this.#generation++}`, {
        with: { type: "css" }
      })) as { default: unknown };

      if (!(namespace.default instanceof CSSStyleSheet)) {
        throw new TypeError(`CSS entry for '${this.getIdentifier()}' is not a stylesheet`);
      }

      const index: CSSIndex = {
        default: namespace.default,
        disposableStack: new AsyncDisposableStack()
      };

      this.#cssIndex = index;
      return index;
    })().catch((error: unknown) => {
      this.#cssIndexPromise = null;
      throw error;
    });

    return this.#cssIndexPromise;
  }

  #resetJsIndex(): void {
    this.#jsIndex = null;
    this.#jsIndexPromise = null;
  }

  #resetPatchIndex(): void {
    this.#patchIndex = null;
    this.#patchIndexPromise = null;
  }

  #resetCssIndex(): void {
    this.#cssIndex = null;
    this.#cssIndexPromise = null;
  }
}
