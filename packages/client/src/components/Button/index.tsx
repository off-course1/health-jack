import * as S from './styles';
import { ButtonProps } from './types.d';

function Button({ children, type, onClick }: ButtonProps) {
  return (
    <S.Button color={type} onClick={onClick}>
      {children}
    </S.Button>
  );
}

export default Button;
