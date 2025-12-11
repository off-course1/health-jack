import { CSVLink } from 'react-csv';
import { formatDate } from '../../../utils/dateUtils';
import React from 'react';
import { Pilar, Vote, Answer } from '@health-jack/types';

type Props = {
  children: React.ReactNode;
  questions: {
    pilar: Pilar;
    topic: string;
    question: string;
    answers: Answer[];
    finalGrade: Vote;
    note?: string;
  }[];
  roomName: string;
};

type questionCSV = {
  pilar: string;
  topic: string;
  question: string;
  lowestAnswer: string;
  note: string;
  card: string;
};

const returnLowest = (answer: Answer[]) => {
  let lowest = 10;
  let current = 0;
  answer.map((value) => {
    current = value.vote;
    if (current < lowest) {
      lowest = current;
    }
  });
  return lowest;
};

function stringfyVote(vote: number): string {
  let translatedVote: string;

  if (vote % 3 === 0) {
    translatedVote = '\u2197';
  } else if (vote === 2 || vote === 5 || vote === 8) {
    translatedVote = '\u2192';
  } else {
    translatedVote = '\u2198';
  }

  if (vote < 4) {
    translatedVote += ' / Vermelho';
  } else if (vote < 7) {
    translatedVote += ' / Amarelo';
  } else {
    translatedVote += ' / Verde';
  }

  return translatedVote;
}

function formatPillar(pillar: Pilar): string {
  switch (pillar) {
    case 'tecnico':
      return 'Técnico';

    case 'cultura':
      return 'Cultura';

    case 'organizacional':
      return 'Organizacional';

    case 'negocio':
      return 'Negócio';

    default:
      return '';
  }
}

function exportCSV({ children, questions, roomName }: Props) {
  const noComments = 'Não houve comentários.';

  const sameTopicSamePilar = (topic: string, pilar: string) => {
    const allUsersVotes: Answer[] = [];
    questions
      .filter((v) => v.topic === topic && v.pilar === pilar)
      .map((vote) => {
        vote.answers.map((vote) => {
          allUsersVotes.push(vote);
        });
      });
    const theLowestVote = returnLowest(allUsersVotes);

    return theLowestVote;
  };

  const mountDataCSV = () => {
    const allData: questionCSV[] = [];
    questions.map((vote) => {
      const row = {
        pilar: formatPillar(vote.pilar),
        topic: vote.topic,
        question: vote.question,
        lowestAnswer: stringfyVote(sameTopicSamePilar(vote.topic, vote.pilar)),
        note: vote.note || noComments,
        card: stringfyVote(vote.finalGrade),
      };
      allData.push(row);
    });
    return allData;
  };

  const headers = [
    { label: 'Pilar', key: 'pilar' },
    { label: 'Tópico', key: 'topic' },
    { label: 'Pergunta', key: 'question' },
    { label: 'Menor carta tópico', key: 'lowestAnswer' },
    { label: 'Comentário', key: 'note' },
    { label: 'Carta mais votada', key: 'card' },
  ];

  const data = mountDataCSV();

  const today = formatDate(new Date(), 'yyyyMMdd-HHmm');
  const filename = `${roomName}-${today}.csv`;

  return (
    <>
      <CSVLink
        data={data}
        headers={headers}
        filename={filename}
        separator={';'}
      >
        {children}
      </CSVLink>
    </>
  );
}

export default exportCSV;
