import { describe, it, expect } from 'vitest';

import { roll } from '../src/utils/chance.js';

describe('roll', () => {
  it('returns false when percent <= 0 regardless of rng', () => {
    expect(roll(0, () => 0)).toBe(false);
    expect(roll(-5, () => 0.999)).toBe(false);
  });

  it('returns true when percent >= 100 regardless of rng', () => {
    expect(roll(100, () => 0)).toBe(true);
    expect(roll(150, () => 0.999)).toBe(true);
  });

  it('thresholds rng * 100 against percent', () => {
    // rng = 0.30 -> rng*100 = 30
    expect(roll(31, () => 0.3)).toBe(true);
    expect(roll(30, () => 0.3)).toBe(false);
    expect(roll(29, () => 0.3)).toBe(false);
  });

  it('is roughly fair over many trials', () => {
    let trues = 0;
    const N = 10_000;
    for (let i = 0; i < N; i++) {
      if (roll(25, () => Math.random())) {
        trues++;
      }
    }
    expect(trues / N).toBeGreaterThan(0.2);
    expect(trues / N).toBeLessThan(0.3);
  });
});
