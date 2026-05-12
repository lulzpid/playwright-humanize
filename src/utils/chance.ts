import { defaultRng, type Rng } from './random.js';

/**
 * Returns `true` with the given percent probability.
 *
 * Edge cases:
 *  - `percent <= 0` always returns `false`
 *  - `percent >= 100` always returns `true`
 *  - values outside `[0, 100]` are clamped, not validated, so the caller can
 *    do something like `roll(config.chance)` without bounds-checking.
 */
export function roll(percent: number, rng: Rng = defaultRng): boolean {
  if (percent <= 0) return false;
  if (percent >= 100) return true;
  return rng() * 100 < percent;
}
