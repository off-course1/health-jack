import * as React from 'react';
import socketIoClient from 'socket.io-client';
import { Room, Status, Voting } from '@health-jack/types';
import { Context, State } from './types.d';
import { VoteState } from '../components/Vote/types';
import * as event from '@health-jack/events';
import { toast } from 'react-toastify';

export const SocketContext = React.createContext<Context | null>(null);

export const SocketProvider: React.FC = ({ children }) => {
  const [state, setState] = React.useState<State>({
    room: { name: '', owner: { id: '', name: '' } },
    page: 'login',
    user: { id: '', name: '' },
  });

  const { current: socket } = React.useRef(
    socketIoClient('/', {
      autoConnect: false,
    })
  );

  React.useEffect(() => {
    socket.on(event.ERROR, (message) => toast.error(message));

    socket.on(event.VOTED, (room) => {
      setState((prev: State) => ({ ...prev, room, page: 'vote' }));
    });

    socket.on(event.UPDATE_ROOM, (room) => {
      setState((prev: State) => ({ ...prev, room }));
    });

    socket.on(event.STATUSCHANGED, ({ room, votingWithNewStatus }) => {
      if (votingWithNewStatus?.status === 'finished') {
        setState((prev: State) => ({
          ...prev,
          room,
          page: room.owner.id === state.user.id ? 'newVoting' : 'vote',
        }));
        return;
      }
      setState((prev: State) => ({ ...prev, room }));
    });

    socket.on(event.NEW_VOTING_CREATED, (room) => {
      setState((prev: State) => ({ ...prev, room, page: 'vote' }));
    });

    socket.on(event.SESSIONFINISHED, (room) => {
      setState((prev: State) => ({
        ...prev,
        room,
        page: 'votingSummary',
      }));
    });
  }, [socket, state.user.id]);

  return (
    <SocketContext.Provider value={{ state, setState, socket }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useHj = () => {
  const context = React.useContext(SocketContext);
  if (!context) throw new Error('Context is NULL');

  const {
    state: { room, page, user },
    setState,
    socket,
  } = context;

  const join = (userName: string, roomName: string, isOwner: boolean) => {
    if (socket.disconnected) socket.connect();
    socket.emit(
      event.JOIN,
      { userName, roomName, isOwner },
      (newRoom: Room) => {
        setState({
          room: newRoom,
          page: isOwner ? 'newVoting' : 'vote',
          user: { id: socket.id, name: userName },
        });
      }
    );
  };

  const disconnect = () => {
    socket.disconnect();
    setState({
      room: { name: '', owner: { id: '', name: '' } },
      page: 'login',
      user: { id: '', name: '' },
    });
  };

  const doVote = ({ votingId, vote }: VoteState) => {
    const roomName = room.name;
    const userName = user.name;
    socket.emit(event.VOTE, { roomName, userName, votingId, vote });
  };

  const changeVoteStatus = (
    votingId: string,
    status: Status,
    note?: string
  ) => {
    socket.emit(event.CHANGEVOTINGSTATUS, {
      roomName: room.name,
      votingId,
      status,
      note,
    });
  };

  const newSessionVote = (voting: Partial<Voting>) => {
    socket.emit(event.NEW_VOTING, {
      roomName: room.name,
      pilar: voting.pilar,
      topic: voting.topic,
      question: voting.question,
    });
  };

  const finishSession = (votingId: string, note?: string) => {
    const roomName = room.name;
    socket.emit(event.FINISHSESSION, { roomName, votingId, note });
  };

  return {
    room,
    user,
    join,
    page,
    doVote,
    disconnect,
    changeVoteStatus,
    newSessionVote,
    finishSession,
  };
};
