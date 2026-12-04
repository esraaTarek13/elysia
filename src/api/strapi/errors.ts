export class StrapiError extends Error {
  readonly status: number;

  constructor(message: string, options: { status: number; cause?: unknown }) {
    super(message, { cause: options.cause });
    this.name = "StrapiError";
    this.status = options.status;
  }

  get isNotFound() {
    return this.status === 404;
  }
}
