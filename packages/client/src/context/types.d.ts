import { Room, User } from '@health-jack/types';
import { Socket } from 'socket.io-client';

export type Page = 'login' | 'newVoting' | 'vote' | 'votingSummary';

export type State = {
  room: Room;
  page: Page;
  user: User;
};

export type Context = {
  state: State;
  setState: Dispatch<SetStateAction<State>>;
  socket: Socket;
};
