export { typeInto, type HumanizableElement, type TypeIntoDependencies } from './actions/typeInto.js';
export {
  resolveConfig,
  DEFAULT_TYPE_INTO_CONFIG,
  type TypeIntoConfig,
  type ResolvedTypeIntoConfig,
  type MistakeConfig,
  type DelayConfig,
  type DelayRange,
  type ChanceDelay,
} from './schemas/configs.js';
export { roll } from './utils/chance.js';
export { intInRange, neighborChar, defaultRng, type Rng } from './utils/random.js';
export { defaultSleep, type Sleeper } from './utils/delay.js';
