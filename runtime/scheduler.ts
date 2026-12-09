import { recordPhase } from "./timings.js";

type TaskPriority = "user-blocking" | "user-visible" | "background";

interface TaskOptions {
  priority?: TaskPriority;
  delay?: number;
  signal?: AbortSignal;
}

interface BrowserScheduler {
  postTask?<T>(task: () => T | Promise<T>, options?: TaskOptions): Promise<T>;
  yield?(): Promise<void>;
}

const browserScheduler = (globalThis as { scheduler?: BrowserScheduler }).scheduler;

export async function yieldToMain(): Promise<void> {
  if (browserScheduler?.yield) {
    await browserScheduler.yield();
    return;
  }

  if (browserScheduler?.postTask) {
    await browserScheduler.postTask(() => undefined, { priority: "user-visible" });
    return;
  }

  await new Promise<void>((resolve) => {
    setTimeout(resolve, 0);
  });
}

export function startTiming(label: string): () => void {
  const startedAt = performance.now();
  let finished = false;

  return () => {
    if (finished) {
      return;
    }

    finished = true;
    recordPhase(label, performance.now() - startedAt, { startedAt });
  };
}

export async function measureAsync(
  name: string,
  task: () => unknown | Promise<unknown>
): Promise<number> {
  const startedAt = performance.now();

  try {
    await task();
    return performance.now() - startedAt;
  } finally {
    recordPhase(name, performance.now() - startedAt, { startedAt });
  }
}
