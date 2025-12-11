import styled from 'styled-components';

export const Wrapper = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: space-around;
`;

export const Waiting = styled.div`
  font-size: 36px;
`;

export const Voting = styled.div`
  display: flex;
  padding: 15px 0;
  align-items: center;
  flex-direction: column;
  color: var(--base-purple);

  .label {
    font-size: var(--medium);
    color: var(--base-dark-gray);
  }
  .topic {
    font-size: 26px;
    font-weight: 500;
  }
  .question {
    font-size: var(--large);
  }
`;

export const Cards = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  text-align: center;
  > * {
    margin: 10px;
  }
  .label {
    font-size: var(--medium);
    color: var(--base-dark-gray);
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 897px;
  margin-top: 20px;
`;

export const Span = styled.span`
  font-size: var(--medium);
  color: var(--base-dark-gray);
`;

export const ModaContainer = styled.div`
  top: 65%;
  right: 0;
  position: fixed;
`;

export const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin: 20px;
  > * {
    margin: 10px;
  }
`;
