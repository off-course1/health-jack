import { Voting } from '@health-jack/types';

type NewVotingProps = {
  onSubmit: (voting: Partial<Voting>) => void;
};
