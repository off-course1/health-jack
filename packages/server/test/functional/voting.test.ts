import { Room, User, Voting } from '@health-jack/types';
import {
  changeVotingStatus,
  validateStatus,
} from '../../src/controllers/events/changeVotingStatus';
import Cache from '../../src/services/cache';
import {
  newVote,
  findVotingById,
  updateVotings,
  getUsersAlreadyVoted,
  updateVoting,
  fillNewVoting,
} from '../../src/controllers/voting';
import { setRoomInCache } from '../../src/controllers/room';

describe('Voting Controller', () => {
  let room: Room;
  let voting: Voting;
  let user: User;

  beforeAll(() => {
    voting = {
      id: '9999',
      pilar: 'cultura',
      topic: 'Testing cultura',
      status: 'inProgress',
      question: "What's the culture?",
      answers: [],
    };

    room = {
      name: '1234',
      owner: {
        id: '9898',
        name: 'Facilitador',
      },
      voting: [{ ...voting }],
    };

    user = {
      id: 'abcd',
      name: 'Johnny Cash',
    };
  });

  describe('newVote', () => {
    test('should create new answer and return the updated voting object', async () => {
      const expected = { ...voting, answers: [{ user, vote: 5 }] };
      const result = await newVote(room, user, '9999', 5);
      expect(result).toEqual(expected);
    });

    test("should return exception 'Votação não iniciada.' when votingId doesn't exists", async () => {
      try {
        await newVote(room, user, '1', 5);
      } catch (error) {
        expect(error).toEqual(Error('Votação não iniciada.'));
      }
    });

    test("should return exception 'Votação finalizada' when status is finished", async () => {
      const newVoting: Voting = { ...voting, status: 'finished' };
      try {
        await newVote({ ...room, voting: [newVoting] }, user, '9999', 5);
      } catch (error) {
        expect(error).toEqual(Error('Votação finalizada.'));
      }
    });

    test("should return exception 'Votação finalizada' when status is closed", async () => {
      const newVoting: Voting = { ...voting, status: 'closed' };
      const newRoom = { ...room, voting: [newVoting] };

      try {
        await newVote(newRoom, user, '9999', 5);
      } catch (error) {
        expect(error).toEqual(Error('Votação encerrada.'));
      }
    });

    test("should update voting answers array when there's already one answer at least", async () => {
      const newVoting: Voting = {
        ...voting,
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 8,
          },
        ],
      };
      const newRoom: Room = { ...room, voting: [newVoting] };
      const result = await newVote(newRoom, user, '9999', 9);

      const expected = {
        id: '9999',
        pilar: 'cultura',
        topic: 'Testing cultura',
        status: 'inProgress',
        question: "What's the culture?",
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 8,
          },
          { user: { id: 'abcd', name: 'Johnny Cash' }, vote: 9 },
        ],
      };
      expect(result).toEqual(expected);
    });

    test('should update the user vote', async () => {
      const newVoting: Voting = {
        ...voting,
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 8,
          },
        ],
      };
      const newRoom: Room = { ...room, voting: [newVoting] };
      const newUser: User = { id: 'oisfh', name: 'Victor Doom' };
      const result = await newVote(newRoom, newUser, '9999', 9);

      const expected = {
        id: '9999',
        pilar: 'cultura',
        topic: 'Testing cultura',
        status: 'inProgress',
        question: "What's the culture?",
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 9,
          },
        ],
      };
      expect(result).toEqual(expected);
    });
  });

  describe('findVotingById', () => {
    test('should return voting if id exists', async () => {
      const result = await findVotingById(room, '9999');
      expect(result).toEqual({
        id: '9999',
        pilar: 'cultura',
        topic: 'Testing cultura',
        status: 'inProgress',
        question: "What's the culture?",
        answers: [],
      });
    });
    test("should return error 'Votação não iniciada.' if id doesn't exists", async () => {
      try {
        await findVotingById(room, '');
      } catch (error) {
        expect(error).toEqual(Error('Votação não iniciada.'));
      }
    });
  });

  describe('updateVotings', () => {
    test('should update a votings array with a new voting', () => {
      let votings: Voting[] = [];
      const newVoting: Voting = { ...voting };
      let result = updateVotings(votings, newVoting);
      expect(result).toEqual([{ ...voting }]);
      votings = [{ ...voting }];
      result = updateVotings(votings, { ...newVoting });
      expect(result).toEqual([{ ...voting }]);
      result = updateVotings(votings, { ...newVoting, id: 'abcd' });
      expect(result).toEqual([...votings, { ...newVoting, id: 'abcd' }]);
    });
  });

  describe('getUsersAlreadyVoted', () => {
    test('should return a new array with the users object', () => {
      const newVoting: Voting = {
        ...voting,
        answers: [
          { user: { id: '123ABC', name: 'Johhny' }, vote: 5 },
          { user: { id: '999DDD', name: 'Charles' }, vote: 4 },
        ],
      };

      let result = getUsersAlreadyVoted(newVoting);
      expect(result).toEqual([
        { id: '123ABC', name: 'Johhny' },
        { id: '999DDD', name: 'Charles' },
      ]);

      result = getUsersAlreadyVoted({ ...voting, answers: [] });
      expect(result).toEqual([]);
    });
  });

  describe('changeVotingStatus', () => {
    const cache = new Cache<Room>();
    let roomWithoutAnswers: Room;
    beforeAll(async () => {
      roomWithoutAnswers = {
        name: 'pericles',
        owner: { id: '777', name: 'rafa moreira' },
      };
      await setRoomInCache(room, cache);
      await setRoomInCache(roomWithoutAnswers, cache);
    });
    test('should return a room with voting status is closed', async () => {
      const result = await changeVotingStatus(
        room.name,
        '9999',
        'closed',
        '',
        cache
      );
      expect(result.voting).toEqual(
        expect.arrayContaining([
          {
            id: '9999',
            pilar: 'cultura',
            topic: 'Testing cultura',
            status: 'closed',
            question: "What's the culture?",
            answers: [],
          },
        ])
      );
    });
    test("should return exception 'Votação não iniciada.' when votingId doesn't exists", async () => {
      try {
        await changeVotingStatus(room.name, '', 'closed', '', cache);
      } catch (error) {
        expect(error).toEqual(Error('Votação não iniciada.'));
      }
    });
    test("should return exception 'Votação finalizada.' when voting Status is finished", async () => {
      const newRoom: Room = {
        ...room,
        voting: [{ ...voting, status: 'finished' }],
      };
      await setRoomInCache(newRoom, cache);
      try {
        await changeVotingStatus(newRoom.name, '9999', 'closed', '', cache);
      } catch (error) {
        expect(error).toEqual(Error('Votação finalizada.'));
      }
    });
    test('should return voting with status closed', () => {
      const result = updateVoting(voting, 'status', 'closed');
      expect(result.status).toEqual('closed');
    });
    test('should return voting with answer array empty and status inProgress, with room.voting', () => {
      const result = validateStatus('inProgress', room, voting, '');
      expect(result).toEqual([
        {
          id: '9999',
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'inProgress',
          question: "What's the culture?",
          answers: [],
        },
      ]);
    });
    test('should return voting with answer array empty and status inProgress, without room.voting', () => {
      const result = validateStatus(
        'inProgress',
        roomWithoutAnswers,
        voting,
        ''
      );
      expect(result).toEqual([
        {
          id: '9999',
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'inProgress',
          question: "What's the culture?",
          answers: [],
        },
      ]);
    });
    test('should return voting with status closed, without room.voting', () => {
      const result = validateStatus('closed', roomWithoutAnswers, voting, '');
      expect(result).toEqual([
        {
          id: '9999',
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'closed',
          question: "What's the culture?",
          answers: [],
        },
      ]);
    });
    test('should return voting with note and status finished', () => {
      const newVoting: Voting = {
        ...voting,
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 8,
          },
        ],
      };
      const result = validateStatus(
        'finished',
        room,
        newVoting,
        'adiciona nota'
      );
      expect(result).toEqual([
        {
          id: '9999',
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'finished',
          question: "What's the culture?",
          answers: [
            {
              user: { id: 'oisfh', name: 'Victor Doom' },
              vote: 8,
            },
          ],
          note: 'adiciona nota',
          finalGrade: 8,
        },
      ]);
    });
    test('should return voting with note and status finished, without room.voting', () => {
      const newVoting: Voting = {
        ...voting,
        answers: [
          {
            user: { id: 'oisfh', name: 'Victor Doom' },
            vote: 8,
          },
        ],
      };
      const result = validateStatus(
        'finished',
        roomWithoutAnswers,
        newVoting,
        'adiciona nota'
      );
      expect(result).toEqual([
        {
          id: '9999',
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'finished',
          question: "What's the culture?",
          answers: [
            {
              user: { id: 'oisfh', name: 'Victor Doom' },
              vote: 8,
            },
          ],
          note: 'adiciona nota',
          finalGrade: 8,
        },
      ]);
    });
  });

  describe('newVoting', () => {
    test('should create new voting session and return the updated voting object', () => {
      const result = fillNewVoting(
        'cultura',
        'Testing cultura',
        "What's the culture?"
      );
      expect(result).toEqual(
        expect.objectContaining({
          pilar: 'cultura',
          topic: 'Testing cultura',
          status: 'inProgress',
          question: "What's the culture?",
          answers: [],
        })
      );
      expect(Boolean(result.id)).toBe(true);
    });
  });
});
