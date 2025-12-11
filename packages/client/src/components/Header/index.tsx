import * as S from './styles';
import { headerProp } from './types.d';
import close from './close.svg';

export default function Header({ room, owner, userName, onClose }: headerProp) {
  return (
    <S.Wrapper>
      <S.FieldTitleContainer>
        <S.Title>Health Jack</S.Title>
      </S.FieldTitleContainer>

      <S.FieldUserContainer>
        <S.Name>{userName}</S.Name>
        {owner && <S.Title> (Facilitador)</S.Title>}
      </S.FieldUserContainer>

      <S.FieldContainer>
        <S.Title>Sala:</S.Title>
        <S.Name>{room}</S.Name>
      </S.FieldContainer>

      <S.Close src={close} onClick={onClose} />
    </S.Wrapper>
  );
}
