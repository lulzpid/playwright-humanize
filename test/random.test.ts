import { describe, it, expect } from 'vitest';

import { intInRange, neighborChar } from '../src/utils/random.js';

describe('intInRange', () => {
  it('returns min when rng yields 0', () => {
    expect(intInRange(5, 10, () => 0)).toBe(5);
  });

  it('returns max when rng yields just below 1', () => {
    expect(intInRange(5, 10, () => 0.9999)).toBe(10);
  });

  it('stays within bounds for many random draws', () => {
    for (let i = 0; i < 1000; i++) {
      const value = intInRange(0, 9);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThanOrEqual(9);
      expect(Number.isInteger(value)).toBe(true);
    }
  });

  it('handles a single-value range', () => {
    expect(intInRange(7, 7)).toBe(7);
  });

  it('throws when max < min', () => {
    expect(() => intInRange(10, 5)).toThrow(RangeError);
  });

  it('throws on non-finite bounds', () => {
    expect(() => intInRange(Number.NaN, 5)).toThrow(RangeError);
    expect(() => intInRange(0, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe('neighborChar', () => {
  it('returns an uppercase letter for an uppercase input', () => {
    const out = neighborChar('A', () => 0);
    expect(out).toMatch(/^[A-Z]$/);
  });

  it('returns a lowercase letter for a lowercase input', () => {
    const out = neighborChar('a', () => 0);
    expect(out).toMatch(/^[a-z]$/);
  });

  it('returns a digit for a digit input', () => {
    const out = neighborChar('5', () => 0.5);
    expect(out).toMatch(/^[0-9]$/);
  });

  it('returns a letter for a symbol input', () => {
    const out = neighborChar('!', () => 0);
    expect(out).toMatch(/^[a-z]$/);
  });
});
