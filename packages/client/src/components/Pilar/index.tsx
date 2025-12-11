import * as S from './styles';
import { PilarProps, pilares } from './types.d';

export default function Pilar({ type, disabled, onClick }: PilarProps) {
  return (
    <S.Wrapper type={type} disabled={disabled} onClick={onClick}>
      <S.Icon src={pilares[type].icon} />
      <S.Title>{pilares[type].title}</S.Title>
    </S.Wrapper>
  );
}
