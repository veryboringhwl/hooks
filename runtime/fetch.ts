import { reportError } from "./report.js";

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly url: string,
    public readonly detail: string
  ) {
    super(
      detail
        ? `Request failed with ${status} for ${url}: ${detail}`
        : `Request failed with ${status} for ${url}`
    );
    this.name = "HttpError";
  }
}

async function errorDetail(response: Response): Promise<string> {
  const payload: unknown = await response.json().catch(() => null);
  if (
    payload === null ||
    typeof payload !== "object" ||
    !("error" in payload) ||
    typeof payload.error !== "string"
  ) {
    return "";
  }

  return payload.error.slice(0, 500);
}

async function request(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const response = await fetch(input, { cache: "no-store", ...init });
  if (!response.ok) {
    throw new HttpError(response.status, String(input), await errorDetail(response));
  }
  return response;
}

export async function fetchText(input: RequestInfo | URL, init?: RequestInit): Promise<string> {
  return await (await request(input, init)).text();
}

export async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  return (await (await request(input, init)).json()) as T;
}

export interface OptionalFetchOptions {
  quiet?: boolean;
}

export async function fetchOptionalJson<T>(
  input: RequestInfo | URL,
  options: OptionalFetchOptions = {}
): Promise<T | null> {
  try {
    return await fetchJson<T>(input);
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) {
      return null;
    }

    if (options.quiet !== true) {
      reportError(`optional fetch '${String(input)}'`, error, `fetch:${String(input)}`);
    }
    return null;
  }
}
