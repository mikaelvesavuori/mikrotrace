/**
 * @description Used when we cannot find the parent span.
 */
export class MissingParentSpanError extends Error {
  constructor(parentSpanName: string) {
    super(`No parent span found by the name "${parentSpanName}"!`);
    this.name = 'MissingParentSpanError';
  }
}

/**
 * @description Used when user is attempting to create a span
 * with a name that already exists.
 */
export class SpanAlreadyExistsError extends Error {
  constructor(spanName: string) {
    super(`A span with the name "${spanName}" already exists!`);
    this.name = 'SpanAlreadyExistsError';
  }
}

/**
 * @description Used when user tries to create a span with no name.
 */
export class MissingSpanNameError extends Error {
  constructor() {
    super('Missing "spanName" input when trying to create a new span!');
    this.name = 'MissingSpanNameError';
  }
}

/**
 * @description Used when calling `MikroTrace.continue()`
 * before `MikroTrace.start()` has ever been called.
 */
export class MissingInstanceError extends Error {
  constructor() {
    super('MikroTrace has not been initialized. Call `MikroTrace.start()` first.');
    this.name = 'MissingInstanceError';
  }
}
