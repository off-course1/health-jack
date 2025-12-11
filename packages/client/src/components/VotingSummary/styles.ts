import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  > * {
    margin: 25px 0;
  }
`;

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: auto auto auto;
  grid-gap: 25px 50px;
`;

export const GridPilar = styled.div``;

export const GridTopic = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: left;
`;

export const GridCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
`;

export const Title = styled.span`
  font-size: var(--medium);
  color: var(--base-dark-gray);
`;

export const Topic = styled.span`
  font-size: var(--large);
  color: var(--base-purple);
  text-align: left;
  font-weight: bold;
`;

export const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  > * {
    margin: 5px 0;
  }
`;
