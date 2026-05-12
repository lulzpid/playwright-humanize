import { describe, it, expect } from 'vitest';

import { typeInto } from '../src/actions/typeInto.js';
import type { HumanizableElement } from '../src/actions/typeInto.js';

class RecordingElement implements HumanizableElement {
  public readonly events: string[] = [];
  async focus(): Promise<void> {
    this.events.push('focus');
  }
  async press(key: string): Promise<void> {
    this.events.push(`press:${key}`);
  }
}

/** Cycles through a fixed array so test outcomes are deterministic. */
function scriptedRng(values: readonly number[]): () => number {
  let i = 0;
  return () => {
    const v = values[i % values.length];
    i++;
    return v ?? 0;
  };
}

const NO_SLEEP = async (_ms: number): Promise<void> => {};

describe('typeInto', () => {
  it('focuses the element before any keypress', async () => {
    const element = new RecordingElement();
    await typeInto(element, 'hi', { mistakes: { chance: 0 }, delays: { space: { chance: 0 } } }, {
      rng: scriptedRng([0.5]),
      sleep: NO_SLEEP,
    });

    expect(element.events[0]).toBe('focus');
  });

  it('presses every character in order when mistakes are disabled', async () => {
    const element = new RecordingElement();
    await typeInto(element, 'abc', { mistakes: { chance: 0 } }, {
      rng: scriptedRng([0.99]), // every space-pause roll fails too
      sleep: NO_SLEEP,
    });

    expect(element.events).toEqual(['focus', 'press:a', 'press:b', 'press:c']);
  });

  it('emits Space (not a literal " ") for space characters', async () => {
    const element = new RecordingElement();
    await typeInto(element, 'a b', { mistakes: { chance: 0 } }, {
      rng: scriptedRng([0.99]),
      sleep: NO_SLEEP,
    });

    expect(element.events).toEqual(['focus', 'press:a', 'press:Space', 'press:b']);
  });

  it('on a mistake roll: presses a wrong key, sleeps, backspaces, then types the real char', async () => {
    const element = new RecordingElement();
    // chance: 100 -> always mistake on the first char; rng controls the
    // chosen neighbor + delay; remaining rng draws keep subsequent rolls quiet.
    await typeInto(element, 'a', { mistakes: { chance: 100, delay: { min: 50, max: 50 } } }, {
      rng: scriptedRng([0, 0, 0.99]),
      sleep: NO_SLEEP,
    });

    expect(element.events).toEqual([
      'focus',
      'press:a',       // the "wrong" neighbor — neighborChar('a', () => 0) === 'a'
      'press:Backspace',
      'press:a',       // the real one
    ]);
  });

  it('never emits Backspace when mistakes.chance is zero', async () => {
    const element = new RecordingElement();
    await typeInto(element, 'hello world', { mistakes: { chance: 0 }, delays: { space: { chance: 0 } } }, {
      rng: scriptedRng([0.01, 0.5, 0.99]),
      sleep: NO_SLEEP,
    });

    expect(element.events).not.toContain('press:Backspace');
  });

  it('respects the caller-supplied sleeper', async () => {
    const element = new RecordingElement();
    const delays: number[] = [];
    await typeInto(element, 'ab', { mistakes: { chance: 0 }, delays: { space: { chance: 0 } } }, {
      rng: scriptedRng([0.99]),
      sleep: async (ms) => {
        delays.push(ms);
      },
    });

    // two characters -> two char-delays
    expect(delays).toHaveLength(2);
    for (const ms of delays) {
      expect(ms).toBeGreaterThanOrEqual(40);
      expect(ms).toBeLessThanOrEqual(140);
    }
  });
});
