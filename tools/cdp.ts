interface CdpTarget {
  id: string;
  type: string;
  url: string;
  title: string;
  webSocketDebuggerUrl?: string;
}

export function cdpPorts(): string[] {
  const configured = process.env.SPICETIFY_CDP_PORT;
  return configured === undefined ? ["9222", "8088"] : [configured];
}

export function cdpTimeout(): number {
  return Number(process.env.SPICETIFY_CDP_TIMEOUT ?? "30000");
}

export async function findSpotifyTarget(): Promise<CdpTarget> {
  const failures: string[] = [];

  for (const port of cdpPorts()) {
    let response: Response;

    try {
      response = await fetch("http://127.0.0.1:" + port + "/json/list");
    } catch {
      failures.push("no CDP endpoint at http://127.0.0.1:" + port);
      continue;
    }

    if (!response.ok) {
      failures.push("CDP target list at " + port + " returned " + response.status);
      continue;
    }

    const targets = (await response.json()) as CdpTarget[];
    const target = targets.find(
      (entry) => entry.type === "page" && entry.url.includes("xpui.app.spotify.com")
    );

    if (!target?.webSocketDebuggerUrl) {
      failures.push("no debuggable Spotify page found on port " + port);
      continue;
    }

    return target;
  }

  throw new Error(
    failures.join("; ") +
      ": start the client with --remote-debugging-port=9222 or --remote-debugging-port=8088, " +
      "or set SPICETIFY_CDP_PORT"
  );
}

export function evaluate(expression: string): Promise<unknown> {
  return findSpotifyTarget().then(
    (target) =>
      new Promise((resolve, reject) => {
        const socket = new WebSocket(target.webSocketDebuggerUrl as string);
        const timeout = cdpTimeout();
        const timer = setTimeout(() => {
          socket.close();
          reject(new Error("timed out waiting for the client after " + timeout + "ms"));
        }, timeout);

        socket.addEventListener("open", () => {
          socket.send(
            JSON.stringify({
              id: 1,
              method: "Runtime.evaluate",
              params: { expression, awaitPromise: true, returnByValue: true }
            })
          );
        });

        socket.addEventListener("message", (event) => {
          const payload = JSON.parse(String(event.data)) as {
            id?: number;
            result?: { result?: { value?: unknown }; exceptionDetails?: { text?: string } };
          };

          if (payload.id !== 1) {
            return;
          }

          clearTimeout(timer);
          socket.close();

          if (payload.result?.exceptionDetails) {
            reject(new Error(payload.result.exceptionDetails.text ?? "evaluation failed"));
            return;
          }

          resolve(payload.result?.result?.value);
        });

        socket.addEventListener("error", () => {
          clearTimeout(timer);
          reject(new Error("could not connect to the CDP websocket"));
        });
      })
  );
}
