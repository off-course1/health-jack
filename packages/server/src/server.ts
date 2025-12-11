import express from 'express';
import { createServer } from 'http';
import path from 'path';
import { Server, Socket } from 'socket.io';
import { Room } from '@health-jack/types';
import * as event from '@health-jack/events';
import Cache from './services/cache';
import Router from './services/router';
import {
  emit,
  emitToMultipleUsers,
  emitWithAnyParam,
  getSocketRoomName,
} from './controllers/socket';
import * as eventCall from './controllers/events';

const cache = new Cache<Room>();

const app = express();
app.use(express.static(path.join(__dirname, 'client', 'build')));

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

io.on('connection', (socket: Socket) => {
  socket.on(event.JOIN, async ({ userName, roomName, isOwner }, callback) => {
    try {
      const newRoom = await eventCall.Join(
        userName,
        socket.id,
        roomName,
        isOwner,
        cache
      );
      socket.join(newRoom.name);
      callback(newRoom);
      emit(io, newRoom.name, event.UPDATE_ROOM, newRoom);
    } catch (error) {
      socket.emit(event.ERROR, error.message);
    }
  });

  socket.on(event.VOTE, async ({ roomName, userName, votingId, vote }) => {
    try {
      const { updatedRoom, usersVoted } = await eventCall.Vote(
        userName,
        socket.id,
        roomName,
        votingId,
        vote,
        cache
      );
      emitToMultipleUsers(io, usersVoted, event.VOTED, updatedRoom);
      emit(io, updatedRoom.owner.id, event.VOTED, updatedRoom);
    } catch (error) {
      socket.emit(event.ERROR, error.message);
    }
  });

  socket.on(
    event.CHANGEVOTINGSTATUS,
    async ({ roomName, votingId, status, note }) => {
      try {
        const room = await eventCall.changeVotingStatus(
          roomName,
          votingId,
          status,
          note,
          cache
        );
        const votingWithNewStatus = room.voting?.find((v) => v.id === votingId);
        emitWithAnyParam(io, room.name, event.STATUSCHANGED, {
          room,
          votingWithNewStatus,
        });
      } catch (error) {
        socket.emit(event.ERROR, error);
      }
    }
  );

  socket.on(event.FINISHSESSION, async ({ roomName, votingId, note }) => {
    try {
      const room = await eventCall.changeVotingStatus(
        roomName,
        votingId,
        'finished',
        note,
        cache
      );
      emit(io, room.name, event.SESSIONFINISHED, room);
    } catch (error) {
      socket.emit(event.ERROR, error);
    }
  });

  socket.on(event.NEW_VOTING, async ({ roomName, pilar, topic, question }) => {
    try {
      const room = await eventCall.newVoting(
        roomName,
        pilar,
        topic,
        question,
        cache
      );
      emit(io, roomName, event.NEW_VOTING_CREATED, room);
    } catch (error) {
      socket.emit(event.ERROR, error);
    }
  });

  cache.getCache().on('expired', function (key) {
    const roomName = getSocketRoomName(socket);
    if (roomName === key) {
      socket.disconnect();
    }
  });

  socket.on('disconnecting', async (reason) => {
    if (reason === 'server namespace disconnect') {
      socket.emit(event.ERROR, 'Tempo limite de conexão atingido');
      return;
    }
    try {
      const roomName = getSocketRoomName(socket);
      if (roomName) {
        await eventCall.Disconnect(roomName, socket.id, cache);
      }
    } catch (error) {
      socket.emit(event.ERROR, error.message);
    }
  });
});

app.use(Router);
server.listen(5000, () => console.log('HJ running on port 5000'));
