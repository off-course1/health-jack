export type User = {
  id: string;
  name: string;
};

export type Pilar = 'tecnico' | 'cultura' | 'organizacional' | 'negocio';

export type Vote = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type Status = 'inProgress' | 'closed' | 'finished';

export type Answer = {
  user: User;
  vote: Vote;
};

export type Voting = {
  id: string;
  pilar: Pilar;
  topic: string;
  question: string;
  answers: Answer[];
  finalGrade?: number;
  note?: string;
  status: Status;
};

export type Room = {
  name: string;
  owner: User;
  users?: User[];
  voting?: Voting[];
};
