import * as S from './styles';
import { Vote, Voting } from '@health-jack/types';
import { ModaAcc } from './types.d';
import Card from '../Card';

export default function Moda({ answers }: Partial<Voting>) {
  const votes = Object.entries(
    answers!
      .map((v) => v.vote)
      .filter((v, _, array) => array.indexOf(v) !== array.lastIndexOf(v))
      .reduce<ModaAcc>(
        (acc, value) => ({
          ...acc,
          [value]: acc[value] ? acc[value]! + 1 : 1,
        }),
        {}
      )
  )
    .sort()
    .reverse();

  return (
    <S.Wrapper>
      <span>Cartas Repetidas</span>
      {votes.map((c, index) => (
        <S.FieldContainer key={index}>
          <S.CardValues>{c[1]}</S.CardValues>
          <Card small type={c[0] as unknown as Vote} />
        </S.FieldContainer>
      ))}
    </S.Wrapper>
  );
}
