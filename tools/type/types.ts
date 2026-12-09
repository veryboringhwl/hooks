export type PrimitiveName =
  | "string"
  | "number"
  | "boolean"
  | "bigint"
  | "symbol"
  | "undefined"
  | "null"
  | "unknown";

export type TypeRef =
  | { kind: "primitive"; name: PrimitiveName }
  | { kind: "reference"; name: string }
  | { kind: "array"; of: TypeRef }
  | { kind: "promise"; of: TypeRef }
  | { kind: "function"; args: number; returns: TypeRef }
  | { kind: "union"; types: TypeRef[] };

export type Member =
  | { kind: "method"; name: string; args: number; returns: TypeRef }
  | { kind: "property"; name: string; type: TypeRef; readonly: boolean; optional: boolean };

export interface TypeDefinition {
  name: string;
  service: boolean;
  members: Member[];
  alias?: TypeRef;
}

export interface DescribedMember {
  name: string;
  kind: "method" | "property";
  arity: number;
  isAsync: boolean;
  readonly: boolean;
  optional: boolean;
  owner: unknown;
  value: unknown;
  shape: string;
}

export interface ServiceEntry {
  description: string;
  value: unknown;
  members: DescribedMember[];
  kind: "object" | "function" | "primitive";
  shape: string;
}

export interface ServiceLike {
  description: string;
}

export interface RegistryLike {
  _map: Map<unknown, ServiceLike>;
  resolve(service: ServiceLike): unknown;
}

export interface PlatformLike {
  getRegistry(): RegistryLike;
  getClipboardAPI(): { copy(value: string): void };
  [key: string]: unknown;
}

export interface GeneratorStats {
  services: number;
  types: number;
  methods: number;
  properties: number;
  aliases: number;
  skippedWebValues: number;
}
