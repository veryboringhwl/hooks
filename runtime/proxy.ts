import { DAEMON_CLIENT_HEADER, DAEMON_HTTP_URL } from "../env.js";

const PROXY_URL = new URL(`${DAEMON_HTTP_URL}/proxy/`);

function toUrl(input: RequestInfo | URL): URL {
  if (input instanceof URL) {
    return new URL(input.href);
  }

  if (input instanceof Request) {
    return new URL(input.url);
  }

  return new URL(input, location.href);
}

export function proxy(input: RequestInfo | URL, init: RequestInit = {}): Request {
  const headers = new Headers(
    init.headers ?? (input instanceof Request ? input.headers : undefined)
  );
  headers.set(DAEMON_CLIENT_HEADER, "renderer");

  const base: RequestInit =
    input instanceof Request
      ? {
          method: input.method,
          headers,
          body: input.body,
          mode: input.mode,
          credentials: input.credentials,
          cache: input.cache,
          redirect: input.redirect,
          referrer: input.referrer,
          referrerPolicy: input.referrerPolicy,
          integrity: input.integrity,
          keepalive: input.keepalive,
          signal: input.signal
        }
      : { headers };

  const requestInit: RequestInit & { duplex?: "half" } = { ...base, ...init, headers };
  if (requestInit.body != null) {
    requestInit.duplex = "half";
  }

  return new Request(new URL(PROXY_URL + encodeURIComponent(toUrl(input).href)), requestInit);
}
