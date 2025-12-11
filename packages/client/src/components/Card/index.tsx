import * as S from './styles';
import arrow from './arrow.svg';
import { CardProps } from './types.d';

export default function Card({
  small,
  type,
  ready,
  hidden,
  onClick,
  selected,
}: CardProps) {
  return (
    <S.Card
      small={small}
      type={type}
      ready={ready}
      hidden={hidden}
      onClick={onClick}
      selected={selected}
    >
      <S.Icon src={arrow} />
    </S.Card>
  );
}
