import { describe, it, expect } from 'vitest';

import { DEFAULT_TYPE_INTO_CONFIG, resolveConfig } from '../src/schemas/configs.js';

describe('resolveConfig', () => {
  it('returns the defaults when no input is given', () => {
    expect(resolveConfig(undefined)).toEqual(DEFAULT_TYPE_INTO_CONFIG);
  });

  it('returns the defaults when an empty object is given', () => {
    expect(resolveConfig({})).toEqual(DEFAULT_TYPE_INTO_CONFIG);
  });

  it('shallow-overrides mistakes.chance without losing the delay range', () => {
    const result = resolveConfig({ mistakes: { chance: 25 } });
    expect(result.mistakes.chance).toBe(25);
    expect(result.mistakes.delay).toEqual(DEFAULT_TYPE_INTO_CONFIG.mistakes.delay);
  });

  it('shallow-overrides delays.space.min without losing the chance', () => {
    const result = resolveConfig({ delays: { space: { min: 999 } } });
    expect(result.delays.space.min).toBe(999);
    expect(result.delays.space.chance).toBe(DEFAULT_TYPE_INTO_CONFIG.delays.space.chance);
    expect(result.delays.space.max).toBe(DEFAULT_TYPE_INTO_CONFIG.delays.space.max);
  });

  it('overrides a full sub-config when every field is specified', () => {
    const result = resolveConfig({
      mistakes: { chance: 0, delay: { min: 0, max: 0 } },
    });
    expect(result.mistakes).toEqual({ chance: 0, delay: { min: 0, max: 0 } });
  });
});
