import { DAEMON_HTTP_TIMEOUT_MS, DAEMON_HTTP_URL, DAEMON_RENDERER_HEADERS } from "../env.js";
import { fetchJson } from "./fetch.js";

interface ClassmapStatus {
  version: string;
  exact: boolean;
  sha256?: string;
}

export async function refreshClassmap(): Promise<void> {
  try {
    const status = await fetchJson<ClassmapStatus>(`${DAEMON_HTTP_URL}/client/classmap`, {
      headers: DAEMON_RENDERER_HEADERS,
      signal: AbortSignal.timeout(DAEMON_HTTP_TIMEOUT_MS)
    });
    const digest = status.sha256?.slice(0, 12) ?? "unknown";
    console.debug(
      `[hooks] classmap ${status.version}${status.exact ? "" : " (nearest)"} ${digest}`
    );
  } catch (error) {
    console.warn("[hooks] classmap refresh failed; using the cached map", error);
  }
}
