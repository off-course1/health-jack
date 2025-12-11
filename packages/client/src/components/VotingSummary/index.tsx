import Button from '../Button';
import Card from '../Card';
import Pilar from '../Pilar';
import * as S from './styles';
import { summaryProps } from './types.d';
import ExportCSV from '../ExportFile/CSV';
import { useHj } from '../../context/socket';
import { Vote, Pilar as PilarType } from '@health-jack/types';

function VotingSummary() {
  const { disconnect, room, user } = useHj();

  const summary = room.voting?.reduce<summaryProps>((prev, current, index) => {
    const { pilar, topic, finalGrade } = current;
    const previousGrade = prev[pilar]?.[0].finalGrade || 9;
    const lastGrade = previousGrade < finalGrade! ? previousGrade : finalGrade;

    return {
      ...prev,
      [pilar]: prev[pilar]
        ? prev[pilar]?.[0].topic === topic
          ? [{ ...prev[pilar]![index], topic, finalGrade: lastGrade }]
          : [...prev[pilar]!, { topic, finalGrade }]
        : [{ topic, finalGrade }],
    };
  }, {});

  const votingsToCSV = room.voting?.map((v) => ({
    pilar: v.pilar,
    topic: v.topic,
    question: v.question,
    answers: v.answers,
    finalGrade: v.finalGrade as Vote,
    note: v.note,
  }));

  return (
    <>
      <S.Wrapper>
        <S.GridContainer>
          <S.GridPilar>
            <S.Title>Pilares</S.Title>
          </S.GridPilar>
          <S.GridTopic>
            <S.Title>Topicos</S.Title>
          </S.GridTopic>
          <S.GridCard>
            <S.Title>Notas</S.Title>
          </S.GridCard>
          {Object.entries(summary!).map((s) => (
            <>
              <S.GridPilar>
                <Pilar type={s[0] as unknown as PilarType}></Pilar>
              </S.GridPilar>
              <S.GridTopic>
                {s[1]!.map((v) => (
                  <S.Topic>{v.topic}</S.Topic>
                ))}
              </S.GridTopic>
              <S.GridCard>
                {s[1]!.map((v) =>
                  v.finalGrade ? (
                    <Card small type={v.finalGrade}></Card>
                  ) : (
                    <div style={{ height: '35px' }}></div>
                  )
                )}
              </S.GridCard>
            </>
          ))}
        </S.GridContainer>
        <S.ButtonContainer>
          {room.owner.id === user.id && (
            <ExportCSV questions={votingsToCSV!} roomName={room.name}>
              <Button type="secondary">Exportar</Button>
            </ExportCSV>
          )}
          <Button onClick={disconnect}>Sair</Button>
        </S.ButtonContainer>
      </S.Wrapper>
    </>
  );
}

export default VotingSummary;
