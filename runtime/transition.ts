export class Transition {
  #tail: Promise<void> = Promise.resolve();

  public wait(): Promise<void> {
    return this.#tail;
  }

  public run<T>(task: () => T | Promise<T>): Promise<T> {
    const result = this.#tail.then(task);

    this.#tail = result.then(
      () => undefined,
      () => undefined
    );

    return result;
  }
}
