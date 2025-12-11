import { Room, Voting } from '@health-jack/types';
import Cache from '../../src/services/cache';
import {
  getRoomFromCache,
  getUserByUserId,
  setRoomInCache,
  updateRoom,
} from '../../src/controllers/room';

const cache = new Cache<Room>();

describe('Room Controller', () => {
  let room: Room;
  beforeAll(() => {
    room = {
      name: 'ABCD',
      owner: {
        id: '1a2b',
        name: 'Jackie',
      },
    };
    cache.set('ABCD', room);
  });

  describe('getRoomFromCache', () => {
    test('should return a room object from cache', async () => {
      const result = await getRoomFromCache('ABCD', cache);
      expect(result).toEqual({
        name: 'ABCD',
        owner: {
          id: '1a2b',
          name: 'Jackie',
        },
      });
    });
    test('should throw a error "Value of EFGH not found in cache" when no room found in cache', async () => {
      try {
        await getRoomFromCache('EFGH', cache);
      } catch (error) {
        expect(error.message).toBe('Value of EFGH not found in cache');
      }
    });
  });

  describe('setRoomInCache', () => {
    test('should add a room object in cache and return the value', async () => {
      const result = await setRoomInCache(room, cache);
      expect(result).toEqual({
        name: 'ABCD',
        owner: {
          id: '1a2b',
          name: 'Jackie',
        },
      });
    });
  });

  describe('updateRoom', () => {
    test('should update the room object', () => {
      const voting: Voting = {
        id: '9999',
        pilar: 'cultura',
        topic: 'Testing cultura',
        status: 'inProgress',
        question: "What's the culture?",
        answers: [],
      };
      const result = updateRoom(room, 'voting', [voting]);
      expect(result).toEqual({
        name: 'ABCD',
        owner: {
          id: '1a2b',
          name: 'Jackie',
        },
        voting: [
          {
            id: '9999',
            pilar: 'cultura',
            topic: 'Testing cultura',
            status: 'inProgress',
            question: "What's the culture?",
            answers: [],
          },
        ],
      });
    });
  });

  describe('getUserByUserId', () => {
    test('should return a user object', async () => {
      const fakeRoom: Room = {
        ...room,
        users: [{ id: 'abc', name: 'John Smith' }],
      };
      const result = await getUserByUserId(fakeRoom, 'John Smith', 'abc');
      expect(result).toEqual({ id: 'abc', name: 'John Smith' });
    });
    test('should return error message when the user not exists', async () => {
      try {
        await getUserByUserId(room, 'John Smith', 'abc');
      } catch (error) {
        expect(error.message).toEqual(
          'Usuário John Smith não existe na sala ABCD'
        );
      }
    });
  });
});
