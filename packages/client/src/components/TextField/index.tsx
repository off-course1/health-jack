import { TextFieldProps } from './types.d';
import * as S from './styles';

function TextField({ name, white, label, value, onChange }: TextFieldProps) {
  return (
    <S.Wrapper white={white}>
      <S.TextField name={name} value={value} onChange={onChange}></S.TextField>
      <S.Label>{label}</S.Label>
    </S.Wrapper>
  );
}

export default TextField;
