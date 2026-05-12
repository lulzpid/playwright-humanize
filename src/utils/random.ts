/** A unit-interval RNG: must return a number in [0, 1). */
export type Rng = () => number;

export const defaultRng: Rng = Math.random;

/** Integer in `[min, max]` inclusive, drawn uniformly from `rng`. */
export function intInRange(min: number, max: number, rng: Rng = defaultRng): number {
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    throw new RangeError('min and max must be finite numbers.');
  }
  if (max < min) {
    throw new RangeError(`max (${max}) must be >= min (${min}).`);
  }
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  return lo + Math.floor(rng() * (hi - lo + 1));
}

/** Random alphabetic neighbor of a character — used to fabricate typos. */
export function neighborChar(target: string, rng: Rng = defaultRng): string {
  const ch = target[0];
  if (!ch) {
    return target;
  }
  const code = ch.charCodeAt(0);
  // Letters: stay in same case
  if (code >= 65 && code <= 90) {
    return String.fromCharCode(65 + intInRange(0, 25, rng));
  }
  if (code >= 97 && code <= 122) {
    return String.fromCharCode(97 + intInRange(0, 25, rng));
  }
  // Digits
  if (code >= 48 && code <= 57) {
    return String.fromCharCode(48 + intInRange(0, 9, rng));
  }
  // Anything else: fall back to a plausible adjacent letter
  return String.fromCharCode(97 + intInRange(0, 25, rng));
}
