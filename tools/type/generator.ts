import { renderDefinitions, renderType } from "./render.js";
import {
  BOOLEAN_METHOD,
  MAX_DATA_KEYS,
  READ_METHOD,
  ROOT_CONFIG_GETTERS,
  describeObject,
  isApiLike,
  isAsyncFunction,
  isPlainObject,
  isPromiseLike,
  isWebApi
} from "./runtime.js";

import type {
  DescribedMember,
  GeneratorStats,
  PlatformLike,
  ServiceEntry,
  ServiceLike,
  TypeDefinition,
  TypeRef
} from "./types.js";

const unknown: TypeRef = { kind: "primitive", name: "unknown" };
const reference = (name: string): TypeRef => ({ kind: "reference", name });
const promise = (of: TypeRef): TypeRef => ({ kind: "promise", of });

const typeNameFromPath = (path: string): string => {
  const segments = path
    .replace(/^PlatformAutoGen\.?/, "")
    .split(".")
    .filter(Boolean)
    .map((segment) => segment.replace(/^get(?=[A-Z])/, ""))
    .flatMap((segment) => segment.split(/[^a-zA-Z0-9_$]+/))
    .filter(Boolean);

  const selected = segments.length > 4 ? segments.slice(-4) : segments;
  const name = selected
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join("");

  return name || "Anonymous";
};

export class PlatformTypeGenerator {
  private readonly definitions = new Map<string, TypeDefinition>();
  private readonly objectNames = new WeakMap<object, string>();
  private readonly shapeNames = new Map<string, string>();
  private readonly usedNames = new Set<string>();
  private readonly serviceObjects = new WeakMap<object, string>();
  private readonly serviceGetters = new Map<string, string>();
  private readonly serviceMembers = new Map<
    string,
    { value: unknown; members: DescribedMember[] }
  >();
  private readonly serviceEntries: ServiceEntry[] = [];
  private readonly aliases = new Set<string>();
  private skippedWebValues = 0;
  private processedServices = 0;
  private readonly rootName = "PlatformAutoGen";

  public constructor(private readonly platform: PlatformLike) {}

  public generate(): string {
    const root: TypeDefinition = { name: this.rootName, service: false, members: [] };
    this.definitions.set(root.name, root);
    this.usedNames.add(root.name);

    this.readServices();
    this.fillRoot(root);
    this.fillServices();

    return renderDefinitions(
      [...this.definitions.values()],
      this.rootName,
      String(this.platform["version"] ?? "unknown")
    );
  }

  public get stats(): GeneratorStats {
    let methods = 0;
    let properties = 0;

    for (const definition of this.definitions.values()) {
      if (definition.alias) continue;
      for (const member of definition.members) {
        if (member.kind === "method") methods++;
        else properties++;
      }
    }

    return {
      services: this.processedServices,
      types: this.definitions.size,
      methods,
      properties,
      aliases: this.aliases.size,
      skippedWebValues: this.skippedWebValues
    };
  }

  private uniqueName(raw: string): string {
    const base = raw.replace(/[^a-zA-Z0-9_$]/g, "_").replace(/^([0-9])/, "_$1") || "Anonymous";
    if (!this.usedNames.has(base)) {
      this.usedNames.add(base);
      return base;
    }

    let index = 2;
    while (this.usedNames.has(base + String(index))) index++;
    const name = base + String(index);
    this.usedNames.add(name);
    return name;
  }

  private typeScope(path: string): string {
    return path.replace(/^PlatformAutoGen\.?/, "").split(".")[0] || this.rootName;
  }

  private memberShape(members: DescribedMember[]): string {
    return members.map((member) => member.kind + ":" + member.name + ":" + member.shape).join("|");
  }

  private valueCtorName(value: unknown): string {
    try {
      return (value as { constructor?: { name?: string } }).constructor?.name ?? "Object";
    } catch {
      return "Object";
    }
  }

  private readServices(): void {
    const registry = this.platform.getRegistry();
    const services = Array.from(registry._map.keys()) as ServiceLike[];

    for (const service of services) {
      let value: unknown;
      try {
        value = registry.resolve(service);
      } catch (error) {
        console.warn("[typegen] failed to resolve " + String(service.description), error);
        continue;
      }

      const description = String(service.description || "UnknownService");
      const kind: ServiceEntry["kind"] =
        typeof value === "function"
          ? "function"
          : typeof value === "object" && value !== null
            ? "object"
            : "primitive";
      const members = kind === "object" ? describeObject(value) : [];
      const shape =
        kind === "function"
          ? "fn:" + String((value as Function).length)
          : this.memberShape(members);
      this.serviceEntries.push({ description, value, members, kind, shape });
    }

    this.groupServices();
    this.processedServices = this.serviceEntries.length;
  }

  private groupServices(): void {
    const groups = new Map<string, ServiceEntry[]>();
    const singletons: ServiceEntry[] = [];

    for (const entry of this.serviceEntries) {
      if (entry.kind === "primitive") {
        singletons.push(entry);
        continue;
      }

      const key = entry.kind + "|" + this.valueCtorName(entry.value) + "|" + entry.shape;
      const group = groups.get(key);
      if (group) group.push(entry);
      else groups.set(key, [entry]);
    }

    for (const group of groups.values()) {
      const sorted = [...group].sort(
        (left, right) =>
          left.description.length - right.description.length ||
          left.description.localeCompare(right.description)
      );
      const canonical = sorted[0];
      if (!canonical) continue;

      const canonicalName = this.uniqueName(canonical.description);
      const definition: TypeDefinition = { name: canonicalName, service: true, members: [] };
      this.definitions.set(canonicalName, definition);
      this.serviceGetters.set("get" + canonical.description, canonicalName);

      if (canonical.kind === "function") {
        const fn = canonical.value as Function;
        definition.alias = {
          kind: "function",
          args: fn.length,
          returns: isAsyncFunction(fn as (...args: any[]) => unknown) ? promise(unknown) : unknown
        };
      } else if (canonical.kind === "object") {
        this.serviceMembers.set(canonicalName, {
          value: canonical.value,
          members: canonical.members
        });
      }

      for (const entry of sorted) {
        if (entry !== canonical) {
          const aliasName = this.uniqueName(entry.description);
          this.definitions.set(aliasName, {
            name: aliasName,
            service: true,
            members: [],
            alias: reference(canonicalName)
          });
          this.aliases.add(aliasName);
          this.serviceGetters.set("get" + entry.description, aliasName);
        }

        if (entry.kind === "object" && entry.value !== null && typeof entry.value === "object") {
          this.serviceObjects.set(entry.value, canonicalName);
        }
        if (entry.kind === "function" && typeof entry.value === "function") {
          this.serviceObjects.set(entry.value, canonicalName);
        }
      }
    }

    for (const entry of singletons) {
      const name = this.uniqueName(entry.description);
      this.definitions.set(name, {
        name,
        service: true,
        members: [],
        alias: this.typeOfPrimitive(entry.value)
      });
      this.serviceGetters.set("get" + entry.description, name);
    }
  }

  private fillServices(): void {
    for (const [name, entry] of this.serviceMembers) {
      const definition = this.definitions.get(name);
      if (!definition) continue;
      this.fillInterface(definition, entry.value, entry.members, name);
    }
  }

  private fillRoot(root: TypeDefinition): void {
    const members = describeObject(this.platform);
    for (const member of members) {
      if (member.kind === "method" && member.name === "getRegistry" && member.arity === 0) {
        root.members.push({
          kind: "method",
          name: member.name,
          args: 0,
          returns: this.invokeRootRegistry(member)
        });
        continue;
      }

      const serviceName = this.serviceGetters.get(member.name);
      if (serviceName && member.kind === "method" && member.arity === 0) {
        root.members.push({
          kind: "method",
          name: member.name,
          args: 0,
          returns: reference(serviceName)
        });
        continue;
      }

      if (member.kind === "method" && ROOT_CONFIG_GETTERS.has(member.name) && member.arity === 0) {
        root.members.push({
          kind: "method",
          name: member.name,
          args: 0,
          returns: this.invokeRootConfig(member)
        });
        continue;
      }

      root.members.push(this.buildMember(member, root.name, 2));
    }
  }

  private invokeRootRegistry(member: DescribedMember): TypeRef {
    try {
      const value = (member.value as (...args: any[]) => unknown).call(this.platform);
      if (value !== null && (typeof value === "object" || typeof value === "function")) {
        return this.ensureApiType(value as object, "PlatformRegistry");
      }
    } catch {}
    return unknown;
  }

  private invokeRootConfig(member: DescribedMember): TypeRef {
    try {
      const value = (member.value as (...args: any[]) => unknown).call(this.platform);
      return this.classifyValue(value, this.rootName + "." + member.name, 3);
    } catch {
      return unknown;
    }
  }

  private fillInterface(
    definition: TypeDefinition,
    owner: unknown,
    members: DescribedMember[],
    path: string
  ): void {
    if (definition.alias) return;
    definition.members = members.map((member) => this.buildMember(member, path, 0, owner));
  }

  private buildMember(
    member: DescribedMember,
    path: string,
    dataDepth: number,
    owner?: unknown
  ): TypeDefinition["members"][number] {
    if (member.kind === "method") {
      const fn = member.value as (...args: any[]) => unknown;
      return {
        kind: "method",
        name: member.name,
        args: member.arity,
        returns: this.inferReturn(fn, member.name, owner ?? member.owner, path + "." + member.name)
      };
    }

    const type = this.classifyValue(member.value, path + "." + member.name, dataDepth);
    return {
      kind: "property",
      name: member.name,
      type,
      readonly: member.readonly,
      optional: member.optional || (type.kind === "primitive" && type.name === "unknown")
    };
  }

  private inferReturn(
    fn: (...args: any[]) => unknown,
    name: string,
    owner: unknown,
    path: string
  ): TypeRef {
    if (isAsyncFunction(fn)) return promise(unknown);
    if (BOOLEAN_METHOD.test(name)) return { kind: "primitive", name: "boolean" };
    if (fn.length !== 0 || !READ_METHOD.test(name)) return unknown;

    let value: unknown;
    try {
      value = fn.call(owner);
    } catch {
      return unknown;
    }

    return this.classifyValue(value, path, 1);
  }

  private classifyValue(value: unknown, path: string, dataDepth: number): TypeRef {
    if (value === null) return { kind: "primitive", name: "null" };
    if (value === undefined) return unknown;

    const kind = typeof value;
    if (
      kind === "string" ||
      kind === "number" ||
      kind === "boolean" ||
      kind === "bigint" ||
      kind === "symbol"
    ) {
      return { kind: "primitive", name: kind };
    }

    if (isWebApi(value)) {
      this.skippedWebValues++;
      return unknown;
    }

    if (isPromiseLike(value)) return promise(unknown);
    if (typeof value === "function") return unknown;

    const serviceName = this.serviceObjects.get(value as object);
    if (serviceName) return reference(serviceName);

    if (Array.isArray(value)) return this.classifyArray(value, path, dataDepth);
    if (value instanceof Map || value instanceof Set) return unknown;
    if (isApiLike(value)) return this.ensureApiType(value as object, path);
    if (dataDepth > 0 && isPlainObject(value)) return this.ensureDataType(value, path, dataDepth);

    return unknown;
  }

  private classifyArray(values: unknown[], path: string, dataDepth: number): TypeRef {
    if (values.length === 0) return { kind: "array", of: unknown };

    const types = values.map((value) => this.classifyValue(value, path, Math.min(dataDepth, 1)));
    const primitivesOnly = types.every(
      (type) =>
        type.kind === "primitive" &&
        type.name !== "unknown" &&
        type.name !== "undefined" &&
        type.name !== "null"
    );

    return { kind: "array", of: primitivesOnly ? this.union(types) : unknown };
  }

  private ensureApiType(value: object, path: string): TypeRef {
    const serviceName = this.serviceObjects.get(value);
    if (serviceName) return reference(serviceName);

    const existingName = this.objectNames.get(value);
    if (existingName) return reference(existingName);

    const members = describeObject(value);
    const shape =
      "api|" +
      this.typeScope(path) +
      "|" +
      this.valueCtorName(value) +
      "|" +
      this.memberShape(members);
    const shapeName = this.shapeNames.get(shape);
    if (shapeName) {
      this.objectNames.set(value, shapeName);
      return reference(shapeName);
    }

    if (members.length === 0) return unknown;

    const name = this.uniqueName(typeNameFromPath(path));
    this.objectNames.set(value, name);
    this.shapeNames.set(shape, name);

    const definition: TypeDefinition = { name, service: false, members: [] };
    this.definitions.set(name, definition);
    this.fillInterface(definition, value, members, name);
    return reference(name);
  }

  private ensureDataType(value: Record<string, unknown>, path: string, depth: number): TypeRef {
    const keys = Object.keys(value).sort();
    if (keys.length === 0 || keys.length > MAX_DATA_KEYS || "__typename" in value) return unknown;

    const shapeParts: string[] = [];
    for (const key of keys) {
      const child = value[key];
      if (isApiLike(child) || isWebApi(child) || typeof child === "function") return unknown;
      if (Array.isArray(child)) {
        const allPrimitive = child.every(
          (item) =>
            item === null ||
            typeof item === "string" ||
            typeof item === "number" ||
            typeof item === "boolean"
        );
        if (!allPrimitive) return unknown;
        shapeParts.push(key + ":array");
      } else if (isPlainObject(child)) {
        if (depth <= 1) return unknown;
        shapeParts.push(key + ":object");
      } else {
        shapeParts.push(key + ":" + typeof child);
      }
    }

    const shape = "data|" + this.typeScope(path) + "|" + shapeParts.join("|");
    const shapeName = this.shapeNames.get(shape);
    if (shapeName) {
      this.objectNames.set(value, shapeName);
      return reference(shapeName);
    }

    const name = this.uniqueName(typeNameFromPath(path));
    this.objectNames.set(value, name);
    this.shapeNames.set(shape, name);

    const definition: TypeDefinition = { name, service: false, members: [] };
    this.definitions.set(name, definition);

    for (const key of keys) {
      const child = value[key];
      const childType = Array.isArray(child)
        ? this.classifyArray(child, name + "." + key, 1)
        : isPlainObject(child) && depth > 1
          ? this.ensureDataType(child, name + "." + key, depth - 1)
          : this.classifyValue(child, name + "." + key, 1);

      definition.members.push({
        kind: "property",
        name: key,
        type: childType,
        readonly: false,
        optional: child === undefined
      });
    }

    return reference(name);
  }

  private typeOfPrimitive(value: unknown): TypeRef {
    if (value === null) return { kind: "primitive", name: "null" };
    if (value === undefined) return unknown;
    const kind = typeof value;
    if (
      kind === "string" ||
      kind === "number" ||
      kind === "boolean" ||
      kind === "bigint" ||
      kind === "symbol"
    ) {
      return { kind: "primitive", name: kind };
    }
    return unknown;
  }

  private union(types: TypeRef[]): TypeRef {
    const unique = new Map<string, TypeRef>();
    for (const type of types) unique.set(renderType(type), type);
    const values = Array.from(unique.values());
    if (values.length === 0) return unknown;
    if (values.length === 1) return values[0] ?? unknown;
    return { kind: "union", types: values };
  }
}
