import { Pilar, Room, User, Vote, Voting } from '@health-jack/types';
import { v4 as uuidv4 } from 'uuid';

export async function findVotingById(
  room: Room,
  votingId: string
): Promise<Voting> {
  const voting = room?.voting?.find((v) => v.id === votingId);

  if (!voting) {
    return Promise.reject(new Error('Votação não iniciada.'));
  }

  if (voting.status === 'finished') {
    return Promise.reject(new Error('Votação finalizada.'));
  }

  return Promise.resolve(voting);
}

export async function newVote(
  room: Room,
  user: User,
  votingId: string,
  vote: Vote
): Promise<Voting> {
  const voting = await findVotingById(room, votingId);

  if (voting.status !== 'inProgress') {
    const errorStatus = {
      closed: 'Votação encerrada.',
      finished: 'Votação finalizada.',
    };
    return Promise.reject(new Error(errorStatus[voting.status]));
  }

  const newAnswers = voting.answers.filter((a) => a.user.id !== user.id);

  return Promise.resolve({
    ...voting,
    answers: [...newAnswers, { user, vote }],
  });
}

export function updateVotings(
  oldVotings: Voting[],
  newVoting: Voting
): Voting[] {
  const filteredVotings = oldVotings.filter((v) => v.id !== newVoting.id);
  return [...filteredVotings, newVoting];
}

export function getUsersAlreadyVoted(voting: Voting): User[] {
  return voting.answers.map((a) => a.user);
}

export function updateVoting<T>(voting: Voting, key: string, value: T): Voting {
  return {
    ...voting,
    [key]: value,
  };
}

export function fillNewVoting(
  pilar: Pilar,
  topic: string,
  question: string
): Voting {
  const voting: Voting = {
    id: uuidv4(),
    pilar: pilar,
    topic: topic,
    question: question,
    answers: [],
    status: 'inProgress',
  };

  return voting;
}
