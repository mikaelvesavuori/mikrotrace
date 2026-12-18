import { test, expect } from 'vitest';

import { getRandomBytes } from '../src/frameworks/getRandomBytes.js';

test('It should get a string of the expected length with valid hex characters', () => {
  const result = getRandomBytes(32);

  expect(result).toHaveLength(32);
  expect(result).toMatch(/^[0-9a-f]+$/);
});

test('It should handle odd lengths', () => {
  const result = getRandomBytes(15);

  expect(result).toHaveLength(15);
  expect(result).toMatch(/^[0-9a-f]+$/);
});

test('It should throw a RangeError for non-positive or non-finite lengths', () => {
  expect(() => getRandomBytes(0)).toThrow(RangeError);
  expect(() => getRandomBytes(-10)).toThrow(RangeError);
  expect(() => getRandomBytes(Number.NaN)).toThrow(RangeError);
  expect(() => getRandomBytes(Number.POSITIVE_INFINITY)).toThrow(RangeError);
});
