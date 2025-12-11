import React, { useState } from 'react';
import * as S from './styles';
import TextField from '../TextField';
import Button from '../Button';
import { FormState } from './types.d';
import { useHj } from '../../context/socket';
import { toast } from 'react-toastify';

const charsLeft = 25;

function Login() {
  const [{ user, roomName, owner }, setLogin] = useState<FormState>({
    user: '',
    roomName: '',
    owner: false,
  });

  const { join } = useHj();

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.name === 'user') {
      setLogin((prev) => ({
        ...prev,
        [e.target.name]: e.target.value.substring(0, charsLeft),
      }));
    } else {
      setLogin((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !roomName) {
      return toast.error(`Campo(s) obrigatório(s): \n
        ${!user ? 'Nome, ' : ''}
        ${!roomName ? 'Nome da Sala ' : ''}
      `);
    }
    join(user, roomName, owner);
  };

  const changeCheckbox = () => {
    setLogin((prev) => ({ ...prev, owner: !owner }));
  };

  return (
    <S.BackGround>
      <S.Title>Health Jack</S.Title>
      <S.Form onSubmit={onSubmit}>
        <S.FormTitle>Welcome</S.FormTitle>
        <S.TextContainer>
          <TextField
            white
            label="Nome"
            name="user"
            value={user}
            onChange={onChange}
          />
          <TextField
            white
            label="Nome da Sala"
            name="roomName"
            value={roomName}
            onChange={onChange}
          />
        </S.TextContainer>
        <S.CheckBox onClick={changeCheckbox}>
          <input type="checkbox" checked={owner} onChange={changeCheckbox} />
          <S.Label>Entrar como facilitador</S.Label>
        </S.CheckBox>
        <Button type="login">Start</Button>
      </S.Form>
    </S.BackGround>
  );
}

export default Login;
