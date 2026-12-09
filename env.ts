const userAgentVersion = navigator.userAgent.match(/Spotify\/(?<version>\d+(?:\.\d+)+)/)?.groups?.[
  "version"
];

export const SPOTIFY_BUILD = userAgentVersion ?? "unknown";

export const SPOTIFY_VERSION =
  SPOTIFY_BUILD === "unknown" ? "unknown" : SPOTIFY_BUILD.slice(0, SPOTIFY_BUILD.lastIndexOf("."));

export const SPOTIFY_VERSION_VALID = SPOTIFY_VERSION !== "unknown";

export { HOOKS_VERSION } from "./version.js";
export const DAEMON_HOST = "localhost:7967";
export const DAEMON_HTTP_URL = `http://${DAEMON_HOST}`;
export const RPC_URL = `ws://${DAEMON_HOST}/rpc`;

export const DAEMON_HTTP_TIMEOUT_MS = 15_000;
export const DAEMON_CLIENT_HEADER = "x-spicetify-client";
export const DAEMON_RENDERER_HEADERS = { [DAEMON_CLIENT_HEADER]: "renderer" } as const;
