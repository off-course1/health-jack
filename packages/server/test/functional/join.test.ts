import { Room, User } from '@health-jack/types';
import { createRoom } from '../../src/controllers/room';
import Cache from '../../src/services/cache';
import * as eventCall from '../../src/controllers/events';

describe('Join Controller', () => {
  let room: Room;
  let user: User;
  let owner: User;
  const cache = new Cache<Room>();

  beforeAll(() => {
    room = {
      name: 'Jhonny',
      owner: {
        id: '9898',
        name: 'Facilitador',
      },
    };

    user = {
      id: 'abcd',
      name: 'Johnny Joestar',
    };

    owner = {
      id: '25252',
      name: 'Bucciarati',
    };
  });

  describe('Room Creation', () => {
    test('Should create a new room, insert into the cache and return the created room', async () => {
      const result = await createRoom(room.name, user, cache);
      expect(result).toEqual({
        name: 'Jhonny',
        owner: user,
      });
    });

    test('Should retun an error when the room already exists', async () => {
      try {
        await createRoom(room.name, user, cache);
      } catch (error) {
        expect(error).toEqual(Error('Sala já existente'));
      }
    });

    test('Should create a new room', async () => {
      const result = await eventCall.Join(
        owner.name,
        owner.id,
        'passione',
        true,
        cache
      );
      expect(result).toEqual({
        name: 'passione',
        owner: owner,
      });
    });

    test('Should insert a new user into a room', async () => {
      let result = await eventCall.Join(
        'giorno',
        '6060',
        'passione',
        false,
        cache
      );
      expect(result.users).toEqual(
        expect.arrayContaining([{ id: '6060', name: 'giorno' }])
      );
      result = await eventCall.Join(
        'abbacchio',
        '7777',
        'passione',
        false,
        cache
      );
      expect(result.users).toHaveLength(2);
    });

    test("Should return an error when the room doesn't exists", async () => {
      try {
        await eventCall.Join('ceasar', '22222', 'joseph joestar', false, cache);
      } catch (error) {
        expect(error).toEqual(Error('Sala não existe'));
      }
    });

    test('Should disconect the owner and return true', async () => {
      const result = await eventCall.Disconnect('passione', owner.id, cache);
      expect(result).toEqual(true);
    });

    test('Should reconnnect the owner', async () => {
      const result = await eventCall.Join(
        owner.name,
        'new owner id',
        'passione',
        true,
        cache
      );
      expect(result.owner.id).toEqual('new owner id');
    });

    test('Should disconect the user and return true', async () => {
      const result = await eventCall.Disconnect('passione', '6060', cache);
      expect(result).toEqual(true);
    });

    test('Should disconect the owner and the last user, delete the room from cache and return true', async () => {
      await eventCall.Disconnect('passione', 'new owner id', cache);
      const result = await eventCall.Disconnect('passione', '7777', cache);
      expect(result).toEqual(true);
    });
  });
});
