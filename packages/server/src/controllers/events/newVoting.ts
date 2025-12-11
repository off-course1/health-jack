import { Pilar, Room } from '@health-jack/types';
import { getRoomFromCache, setRoomInCache, updateRoom } from '../room';
import { fillNewVoting, updateVotings } from '../voting';
import Cache from '../../services/cache';

export async function newVoting(
  roomName: string,
  pilar: Pilar,
  topic: string,
  question: string,
  cache: Cache<Room>
): Promise<Room> {
  const room = await getRoomFromCache(roomName, cache);
  const voting = fillNewVoting(pilar, topic, question);
  const votings = updateVotings(room.voting || [], voting);
  const updatedRoom = updateRoom(room, 'voting', votings);
  await setRoomInCache(updatedRoom, cache);
  return Promise.resolve(updatedRoom);
}
