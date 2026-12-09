export enum LifecycleAdvice {
  NotNeeded = 0,
  ReloadSuggested = 1,
  ReloadNeeded = 2,
  RestartNeeded = 3
}

let currentAdvice = LifecycleAdvice.NotNeeded;
let globalAdvice = LifecycleAdvice.NotNeeded;
const adviceBySource = new Map<string, LifecycleAdvice>();
const listeners = new Set<() => void>();

function recompute(): void {
  let next = globalAdvice;

  for (const advice of adviceBySource.values()) {
    if (advice > next) {
      next = advice;
    }
  }

  if (next === currentAdvice) {
    return;
  }

  currentAdvice = next;
  for (const listener of listeners) {
    listener();
  }
}

export function getLifecycleAdvice(): LifecycleAdvice {
  return currentAdvice;
}

export function subscribeLifecycleAdvice(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setAdviceSource(source: string, advice: LifecycleAdvice): void {
  if (advice === LifecycleAdvice.NotNeeded) {
    adviceBySource.delete(source);
  } else {
    adviceBySource.set(source, advice);
  }

  recompute();
}

export function reportLifecycleAdvice(advice: LifecycleAdvice): void {
  if (advice <= globalAdvice) {
    return;
  }

  globalAdvice = advice;
  recompute();
}

export function resetLifecycleAdvice(): void {
  globalAdvice = LifecycleAdvice.NotNeeded;
  adviceBySource.clear();
  recompute();
}
