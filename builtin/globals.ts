import { reloadModules } from "../engine/reload.js";
import { HOOKS_VERSION, SPOTIFY_BUILD } from "../env.js";
import { BRIDGE_VERSION } from "../internal.js";
import { getInternal } from "../internal.js";
import { resolveChunkSource, resolveSource } from "../runtime/source.js";

export function installTransformGlobal(): void {
  const internal = getInternal();
  internal.__applyTransforms = resolveSource;
  internal.__applyChunkTransforms = resolveChunkSource;
  internal.__reload = reloadModules;
  internal.__bridgeVersion = BRIDGE_VERSION;
  internal.__hooksVersion = HOOKS_VERSION;
  internal.__spotifyBuild = SPOTIFY_BUILD;
}
