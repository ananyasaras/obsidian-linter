describe('rules-runner worker error handling', () => {
  it('posts a worker error and returns true from the real onerror handler', () => {
    const originalGlobals = ['onmessage', 'onerror', 'postMessage'].map((name) => [
      name,
      Object.getOwnPropertyDescriptor(global, name),
    ] as const);
    const postMessage = jest.fn();

    Object.defineProperty(global, 'onmessage', { configurable: true, writable: true, value: null });
    Object.defineProperty(global, 'onerror', { configurable: true, writable: true, value: null });
    Object.defineProperty(global, 'postMessage', { configurable: true, writable: true, value: postMessage });

    try {
      jest.isolateModules(() => {
        jest.requireActual('../src/rules-runner/rules-runner.worker.ts');
      });

      const onerror: unknown = Reflect.get(global, 'onerror');
      const isWorkerErrorHandler = (value: unknown): value is (...args: unknown[]) => boolean =>
        typeof value === 'function';
      if (!isWorkerErrorHandler(onerror)) {
        throw new Error('The worker did not register its error handler');
      }

      expect(onerror('worker failed', undefined, undefined, undefined, new Error('worker failed'))).toBe(true);
      expect(postMessage).toHaveBeenCalledTimes(1);
    } finally {
      for (const [name, descriptor] of originalGlobals) {
        if (descriptor) {
          Object.defineProperty(global, name, descriptor);
        } else {
          Reflect.deleteProperty(global, name);
        }
      }
    }
  });
});
