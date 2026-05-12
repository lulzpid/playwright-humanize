import { setTimeout as sleepFor } from 'node:timers/promises';

export type Sleeper = (ms: number) => Promise<void>;

export const defaultSleep: Sleeper = (ms) => sleepFor(ms);
