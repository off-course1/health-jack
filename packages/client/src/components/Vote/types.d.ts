import { Vote } from '@health-jack/types';

export type VoteState = {
  votingId?: string;
  vote?: Vote;
  note?: string;
};
