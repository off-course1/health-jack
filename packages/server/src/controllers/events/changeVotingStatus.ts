import { Room, Status, Voting } from '@health-jack/types';
import { getRoomFromCache, setRoomInCache, updateRoom } from '../room';
import { findVotingById, updateVoting, updateVotings } from '../voting';
import Cache from '../../services/cache';

export async function changeVotingStatus(
  roomName: string,
  votingId: string,
  status: Status,
  note: string,
  cache: Cache<Room>
): Promise<Room> {
  const room = await getRoomFromCache(roomName, cache);
  const voting = await findVotingById(room, votingId);

  const votings = validateStatus(status, room, voting, note);

  const updatedRoom = updateRoom(room, 'voting', votings);
  await setRoomInCache(updatedRoom, cache);
  return Promise.resolve(updatedRoom);
}

export function validateStatus(
  status: Status,
  room: Room,
  voting: Voting,
  note: string
): Voting[] {
  if (status === 'inProgress') {
    const cleanVotingAnswer = updateVoting(voting, 'answers', []);
    return updateVotings(room.voting || [], {
      ...cleanVotingAnswer,
      status,
    });
  }
  if (status === 'finished') {
    const votes = voting.answers.map((v) => v.vote);
    const votingWithComment = updateVoting(voting, 'note', note);
    return updateVotings(room.voting || [], {
      ...votingWithComment,
      status,
      finalGrade: Math.max(...votes),
    });
  }
  return updateVotings(room.voting || [], { ...voting, status });
}
