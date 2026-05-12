/**
 * Configuration shape for the {@link typeInto} action. Every field is
 * deeply optional; unspecified values fall back to the defaults in
 * {@link DEFAULT_TYPE_INTO_CONFIG}.
 */
export interface TypeIntoConfig {
  /** Probability + recovery delay for a mistyped key. */
  readonly mistakes?: {
    readonly chance?: number;
    readonly delay?: Partial<DelayRange>;
  };
  /** Delay shaping between keystrokes. */
  readonly delays?: {
    readonly char?: Partial<DelayRange>;
    readonly space?: Partial<ChanceDelay>;
  };
}

export interface MistakeConfig {
  /** Percent chance (0-100) that a given keypress is mistyped first. */
  readonly chance: number;
  /** How long the wrong key sits before backspace + retype. */
  readonly delay: DelayRange;
}

export interface DelayConfig {
  /** Delay between every keystroke; jittered uniformly within the range. */
  readonly char: DelayRange;
  /** Extra pause that may follow a space character. */
  readonly space: ChanceDelay;
}

export interface DelayRange {
  readonly min: number;
  readonly max: number;
}

export interface ChanceDelay extends DelayRange {
  /** Percent chance (0-100) that this delay applies on a given trigger. */
  readonly chance: number;
}

/** Resolved configuration after merging defaults; every field is required. */
export interface ResolvedTypeIntoConfig {
  readonly mistakes: MistakeConfig;
  readonly delays: DelayConfig;
}

export const DEFAULT_TYPE_INTO_CONFIG: ResolvedTypeIntoConfig = Object.freeze({
  mistakes: {
    chance: 4,
    delay: { min: 80, max: 250 },
  },
  delays: {
    char: { min: 40, max: 140 },
    space: { chance: 35, min: 100, max: 350 },
  },
});

export function resolveConfig(input: TypeIntoConfig | undefined): ResolvedTypeIntoConfig {
  if (!input) {
    return DEFAULT_TYPE_INTO_CONFIG;
  }

  const baseMistakes = DEFAULT_TYPE_INTO_CONFIG.mistakes;
  const baseDelays = DEFAULT_TYPE_INTO_CONFIG.delays;

  const mistakes: MistakeConfig = {
    chance: input.mistakes?.chance ?? baseMistakes.chance,
    delay: {
      min: input.mistakes?.delay?.min ?? baseMistakes.delay.min,
      max: input.mistakes?.delay?.max ?? baseMistakes.delay.max,
    },
  };

  const delays: DelayConfig = {
    char: {
      min: input.delays?.char?.min ?? baseDelays.char.min,
      max: input.delays?.char?.max ?? baseDelays.char.max,
    },
    space: {
      chance: input.delays?.space?.chance ?? baseDelays.space.chance,
      min: input.delays?.space?.min ?? baseDelays.space.min,
      max: input.delays?.space?.max ?? baseDelays.space.max,
    },
  };

  return { mistakes, delays };
}
