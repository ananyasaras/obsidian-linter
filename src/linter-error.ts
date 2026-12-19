
export class LinterError extends Error {
  constructor(msg: string, cause?: Error, stack?: string) {
    super(msg);

    this.cause = cause ?? null;
    this.stack = (cause?.stack ?? stack ?? null) as string | undefined;

    // Set the prototype explicitly.
    Object.setPrototypeOf(this, LinterError.prototype);
  }
}
