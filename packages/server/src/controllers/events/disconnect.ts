import { Room } from '@health-jack/types';
import Cache from '../../services/cache';
import { deleteRoomFromCahce, getRoomFromCache, setRoomInCache } from '../room';

export async function Disconnect(
  roomName: string,
  socketId: string,
  cache: Cache<Room>
): Promise<boolean> {
  const room = await getRoomFromCache(roomName, cache);

  if (room.owner.id === socketId) {
    room.owner = { name: 'disconnected', id: '' };
  } else {
    room.users = room.users?.filter((user) => user.id != socketId);
  }

  if (!room.users?.length && !room.owner.id) {
    deleteRoomFromCahce(roomName, cache);
  } else {
    await setRoomInCache(room, cache);
  }
  return Promise.resolve(true);
}
