import { PlatformTypeGenerator } from "./generator.js";

import type { GeneratorStats, PlatformLike } from "./types.js";

export function generatePlatformTypes(platform: PlatformLike): {
  output: string;
  stats: GeneratorStats;
} {
  const generator = new PlatformTypeGenerator(platform);
  return { output: generator.generate(), stats: generator.stats };
}

export type { GeneratorStats, PlatformLike } from "./types.js";
