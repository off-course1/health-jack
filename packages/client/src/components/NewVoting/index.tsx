import * as React from 'react';
import * as S from './styles';
import Pilar from '../Pilar';
import Textfield from '../TextField';
import Button from '../Button';
import { NewVotingProps } from './types.d';
import { Voting } from '@health-jack/types';

export default function NewVoting({ onSubmit }: NewVotingProps) {
  const [voting, setVoting] = React.useState<Partial<Voting>>({
    pilar: undefined,
    topic: undefined,
    question: undefined,
  });

  const [errors, setErrors] = React.useState<string[]>([]);

  const onChange = (key: string, value: string) =>
    setVoting((old) => ({ ...old, [key]: value }));

  const onChangePilar = (pilar: string) => onChange('pilar', pilar);

  const renderError = (key: keyof typeof errorMsgs) => {
    const errorMsgs = {
      pilar: 'Selecione um pilar!',
      topic: 'Informe um tópico',
      question: 'Informe uma pergunta!',
    };
    return (
      errors.includes(key) && <span className="error">{errorMsgs[key]}</span>
    );
  };

  const validateVoting = () =>
    Object.entries(voting)
      .filter(([_, value]) => !Boolean(value))
      .map(([key, _]) => key);

  const handleSubmitVoting = () => {
    const errArray = validateVoting();
    if (errArray.length > 0) {
      setErrors(errArray);
      return;
    }
    setErrors([]);
    onSubmit(voting);
  };

  return (
    <S.Wrapper>
      <S.SelectPilar>
        <span>Selecione um Pilar</span>
        <div>
          <Pilar
            type="negocio"
            disabled={voting.pilar !== 'negocio'}
            onClick={() => onChangePilar('negocio')}
          />
          <Pilar
            type="cultura"
            disabled={voting.pilar !== 'cultura'}
            onClick={() => onChangePilar('cultura')}
          />
          <Pilar
            type="organizacional"
            disabled={voting.pilar !== 'organizacional'}
            onClick={() => onChangePilar('organizacional')}
          />
          <Pilar
            type="tecnico"
            disabled={voting.pilar !== 'tecnico'}
            onClick={() => onChangePilar('tecnico')}
          />
        </div>
        {renderError('pilar')}
      </S.SelectPilar>

      <S.TextfieldWrapper>
        <Textfield
          name="topic"
          label="Escreva um tópico"
          value={voting.topic || ''}
          onChange={({ target }) => {
            onChange(target.name, target.value);
          }}
        />
        {renderError('topic')}
        <Textfield
          name="question"
          label="Escreva a pergunta"
          value={voting.question || ''}
          onChange={({ target }) => {
            onChange(target.name, target.value);
          }}
        />
        {renderError('question')}
      </S.TextfieldWrapper>

      <S.ButtonWrapper>
        <Button onClick={handleSubmitVoting}>Iniciar votação</Button>
      </S.ButtonWrapper>
    </S.Wrapper>
  );
}
