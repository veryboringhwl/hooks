export type Transform = (input: string, path: string) => string;

export interface SourceTransform {
  name: string;
  glob: RegExp;
  transform: Transform;
  required?: boolean;
  priority?: number;
}

const registry: SourceTransform[] = [];

export function addSourceTransform(patch: SourceTransform): () => void {
  registry.push(patch);

  return () => {
    const index = registry.indexOf(patch);
    if (index !== -1) {
      registry.splice(index, 1);
    }
  };
}

export function getTransforms(): readonly SourceTransform[] {
  return registry;
}
