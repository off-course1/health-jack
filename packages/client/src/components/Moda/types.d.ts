import { Vote } from '@health-jack/types';

export type ModaAcc = {
  [key in Vote]?: number;
};
