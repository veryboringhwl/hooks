import type { ModuleScope } from "../runtime/scope.js";
import type { ModuleInstance } from "./instance.js";

export type ModuleIdentifier = string;
export type Version = string;
export type StoreIdentifier = string;
export type SyncOrAsync<T> = T | PromiseLike<T>;
export type DisposeFn = () => SyncOrAsync<void>;
export type LifecycleAdviceLevel =
  | "not-needed"
  | "reload-suggested"
  | "reload-needed"
  | "restart-needed";

export interface CatalogVersion {
  artifacts: string[];
  checksum: string;
  dependencies?: Record<ModuleIdentifier, string>;
}

export interface CatalogModule {
  v: Record<Version, CatalogVersion>;
}

export interface Catalog {
  recommended?: ModuleIdentifier[];
  modules: Record<ModuleIdentifier, CatalogModule>;
}

export interface VersionRecord extends CatalogVersion {
  installed: boolean;
}

export interface ModuleRecord {
  enabled?: Version;
  v: Record<Version, VersionRecord>;
}

export interface Vault {
  recommended?: ModuleIdentifier[];
  modules: Record<ModuleIdentifier, ModuleRecord>;
}

export interface Metadata {
  $schema?: string;
  name: string;
  displayName?: string;
  tags: string[];
  preview?: string;
  version: Version;
  authors: string[];
  description: string;
  readme?: string;
  entries: {
    js?: string;
    css?: string;
    patches?: string;
    preload?: string;
  };
  dependencies: Record<ModuleIdentifier, string>;
  incompatible?: ModuleIdentifier[];
  suggested?: ModuleIdentifier[];
  lifecycleAdvice?: LifecycleAdviceLevel;
  hasVault?: boolean;
}

export interface LoadContext {
  module: ModuleInstance;
  scope: ModuleScope;
}

export interface PatchContext {
  module: ModuleInstance;
  scope: ModuleScope;
}

export type IndexPatchFn = (context: PatchContext) => SyncOrAsync<void>;
export type LoadResult = void | DisposeFn | undefined;
export type IndexPreloadFn = (context: PatchContext) => SyncOrAsync<LoadResult>;
export type IndexLoadFn = (context: LoadContext) => SyncOrAsync<LoadResult>;

export interface JSIndex {
  load?: IndexLoadFn;
  disposableStack: AsyncDisposableStack;
}

export interface CSSIndex {
  default: CSSStyleSheet;
  disposableStack: AsyncDisposableStack;
}
