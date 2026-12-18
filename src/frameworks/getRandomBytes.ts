import { randomBytes } from 'node:crypto';

/**
 * @description Get a string of random bytes from the Node crypto module.
 *
 * The `length` value indicates the actual length in readable characters to produce.
 */
export function getRandomBytes(length: number) {
  if (!Number.isFinite(length) || length <= 0) {
    throw new RangeError(`"length" must be a positive finite number, got: ${length}`);
  }

  const bytes = Math.ceil(length / 2);
  return randomBytes(bytes).toString('hex').slice(0, length);
}
