import * as React from 'react';
import Pilar from '../Pilar';
import Card from '../Card';
import Button from '../Button';
import TextField from '../TextField';
import Moda from '../Moda';
import * as S from './styles';
import { Status, User, Vote, Voting } from '@health-jack/types';
import { VoteState } from './types.d';
import { Cards } from '../Card/types.d';
import { useHj } from '../../context/socket';

export default function VoteScreen() {
  const { room, user, doVote, changeVoteStatus, finishSession } = useHj();

  const voting = room.voting?.find(
    (v) => v.status === 'inProgress' || v.status === 'closed'
  );

  const [{ votingId, vote, note }, setVote] = React.useState<VoteState>({
    votingId: undefined,
    vote: undefined,
    note: '',
  });

  React.useEffect(() => {
    setVote({
      vote: undefined,
      votingId: voting?.id,
    });
  }, [voting]);

  const getUserVote = (user: User) =>
    voting?.answers.find((a) => a.user.id === user.id)?.vote;

  const users = room.users;
  const userIsOwner = room.owner.id === user.id;
  const userAlreadyVoted = getUserVote(user);
  const userNotYetVoted = !userAlreadyVoted;
  const selectCard = (vote: Vote) => () => setVote((old) => ({ ...old, vote }));
  const isSelected = (card: Vote) => card === vote;
  const cards: Vote[] = Object.keys(Cards).map(Number).reverse() as Vote[];
  const voteIsNotReady = (user: User) => !voteIsReady(user);
  const votingInProgress = voting?.status === 'inProgress';
  const votingIsClosed = voting?.status === 'closed';

  const voteIsReady = (user: User) =>
    Boolean(voting?.answers.find((a) => a.user.id === user.id));

  const handleSubmitVote = () => {
    if (!votingId || !vote || !doVote) return;
    doVote({ votingId, vote });
  };

  const handleChangeStatus = (status: Status) => {
    if (!votingId) return;
    changeVoteStatus(votingId, status, note);
  };

  const handleFinishSession = () => {
    if (!votingId) return;
    finishSession(votingId, note);
  };

  const renderContent = () => {
    if (!votingIsClosed && userNotYetVoted && !userIsOwner) {
      return (
        <>
          <S.Cards>
            {cards.map((card) => (
              <Card
                type={card}
                onClick={selectCard(card)}
                selected={isSelected(card)}
              />
            ))}
          </S.Cards>
          {voting && <Button onClick={handleSubmitVote}>Enviar</Button>}
        </>
      );
    }

    if (votingIsClosed || userAlreadyVoted || userIsOwner) {
      return (
        <S.Cards>
          {users?.map((user) => (
            <div>
              <Card
                type={getUserVote(user) || 1}
                ready={votingInProgress && voteIsReady(user)}
                hidden={voteIsNotReady(user)}
              />
              <span className="label">{user.name}</span>
            </div>
          ))}
        </S.Cards>
      );
    }
  };

  const renderOwnerOptions = (voting: Voting) => {
    if (userIsOwner && votingInProgress) {
      return (
        <S.ButtonContainer>
          <Button onClick={() => handleChangeStatus('closed')}>
            Virar cartas
          </Button>
        </S.ButtonContainer>
      );
    }

    if (userIsOwner && votingIsClosed) {
      return (
        <>
          <S.TextContainer>
            <S.Span>Adicione comentários</S.Span>
            <TextField
              name="note"
              value={note || ''}
              onChange={(e) =>
                setVote((prev) => ({ ...prev, note: e.target.value }))
              }
            ></TextField>
          </S.TextContainer>
          <S.ButtonContainer>
            <Button
              type="secondary"
              onClick={() => handleChangeStatus('inProgress')}
            >
              Votar novamente
            </Button>
            <Button type="secondary" onClick={handleFinishSession}>
              Finalizar sessão
            </Button>
            <Button onClick={() => handleChangeStatus('finished')}>
              Próxima
            </Button>
          </S.ButtonContainer>
          <S.ModaContainer>
            <Moda answers={voting.answers} />
          </S.ModaContainer>
        </>
      );
    }
  };

  return (
    <S.Wrapper>
      {!voting ? (
        <S.Waiting>Aguarde a pergunta para iniciar a votação...</S.Waiting>
      ) : (
        <>
          <S.Voting>
            <span className="label">Pilar</span>
            <Pilar type={voting.pilar} />
          </S.Voting>
          <S.Voting>
            <span className="label">Tópico</span>
            <span className="topic">{voting.topic}</span>
          </S.Voting>
          <S.Voting>
            <span className="label">Pergunta</span>
            <span className="question">{voting.question}</span>
          </S.Voting>
        </>
      )}
      {renderContent()}
      {renderOwnerOptions(voting as Voting)}
    </S.Wrapper>
  );
}
