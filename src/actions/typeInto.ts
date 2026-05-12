import { resolveConfig, type TypeIntoConfig } from '../schemas/configs.js';
import { roll } from '../utils/chance.js';
import { defaultSleep, type Sleeper } from '../utils/delay.js';
import { defaultRng, intInRange, neighborChar, type Rng } from '../utils/random.js';

/**
 * The slice of Playwright's ElementHandle we actually use. Keeps the public
 * type ergonomic for callers (any `ElementHandle | Locator` works) and keeps
 * tests trivial — a fake with just `focus` and `press` is enough.
 */
export interface HumanizableElement {
  focus(): Promise<void>;
  press(key: string): Promise<void>;
}

export interface TypeIntoDependencies {
  readonly rng?: Rng;
  readonly sleep?: Sleeper;
}

/**
 * Type `text` into `element` with human-like cadence.
 *
 * For each character: with a small probability the wrong key is pressed
 * first, then backspaced and re-typed; spaces optionally get a longer pause
 * to mimic word boundaries; every keystroke is followed by a jittered delay.
 *
 * Tests can pass deterministic `rng` and `sleep` via `deps` for full control.
 */
export async function typeInto(
  element: HumanizableElement,
  text: string,
  config?: TypeIntoConfig,
  deps?: TypeIntoDependencies,
): Promise<void> {
  const cfg = resolveConfig(config);
  const rng = deps?.rng ?? defaultRng;
  const sleep = deps?.sleep ?? defaultSleep;

  await element.focus();

  for (const char of text) {
    if (roll(cfg.mistakes.chance, rng)) {
      const wrong = neighborChar(char, rng);
      await element.press(wrong);
      await sleep(intInRange(cfg.mistakes.delay.min, cfg.mistakes.delay.max, rng));
      await element.press('Backspace');
    }

    if (char === ' ' && roll(cfg.delays.space.chance, rng)) {
      await sleep(intInRange(cfg.delays.space.min, cfg.delays.space.max, rng));
    }

    await element.press(char === ' ' ? 'Space' : char);
    await sleep(intInRange(cfg.delays.char.min, cfg.delays.char.max, rng));
  }
}
