import { Room, User, Vote } from '@health-jack/types';
import Cache from '../../services/cache';
import {
  getRoomFromCache,
  getUserByUserId,
  setRoomInCache,
  updateRoom,
} from '../room';
import { getUsersAlreadyVoted, newVote, updateVotings } from '../voting';

export async function Vote(
  userName: string,
  userId: string,
  roomName: string,
  votingId: string,
  vote: Vote,
  cache: Cache<Room>
): Promise<{ updatedRoom: Room; usersVoted: User[] }> {
  const room = await getRoomFromCache(roomName, cache);
  const user = await getUserByUserId(room, userName, userId);
  const voting = await newVote(room, user, votingId, vote);
  const votings = updateVotings(room.voting || [], voting);
  const updatedRoom = updateRoom(room, 'voting', votings);
  await setRoomInCache(updatedRoom, cache);
  const usersVoted = getUsersAlreadyVoted(voting);

  return Promise.resolve({ updatedRoom, usersVoted });
}
