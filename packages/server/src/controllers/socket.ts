import { Room, User } from '@health-jack/types';
import { Server, Socket } from 'socket.io';

export function emit(
  io: Server,
  recipient: string,
  eventName: string,
  value: Room
): void {
  io.to(recipient).emit(eventName, value);
}

export function emitToMultipleUsers(
  io: Server,
  recipients: User[],
  eventName: string,
  value: Room
): void {
  recipients.forEach((r) => {
    emit(io, r.id, eventName, value);
  });
}

export function emitWithAnyParam<T>(
  io: Server,
  recipient: string,
  eventName: string,
  value: T
): void {
  io.to(recipient).emit(eventName, value);
}

export function getSocketRoomName(socket: Socket): string {
  const roomSet = socket.rooms.values();
  roomSet.next();
  return roomSet.next().value;
}
