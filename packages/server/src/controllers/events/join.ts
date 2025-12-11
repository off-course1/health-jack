import { Room } from '@health-jack/types';
import Cache from '../../services/cache';
import {
  createRoom,
  getRoomFromCache,
  setRoomInCache,
  updateRoom,
} from '../room';

export async function Join(
  userName: string,
  userId: string,
  roomName: string,
  isOwner: boolean,
  cache: Cache<Room>
): Promise<Room> {
  const user = { id: userId, name: userName };
  const trimmedRoomName = roomName.trim();

  if (isOwner) {
    const newRoom = await createRoom(trimmedRoomName, user, cache);
    return Promise.resolve(newRoom);
  }

  if (!cache.has(trimmedRoomName)) {
    return Promise.reject(new Error('Sala não existe'));
  }
  const room = await getRoomFromCache(trimmedRoomName, cache);
  const newUserArray = [...(room.users || []), user];
  const updatedRoom = updateRoom(room, 'users', newUserArray);
  await setRoomInCache(updatedRoom, cache);
  return Promise.resolve(updatedRoom);
}
