import React from 'react';
import GlobalStyles from '../../styles/global';
import styled from 'styled-components';
import Moda from '.';

const Wrapper = styled.div`
  display: flex;
  > * {
    margin: 10px;
  }
`;

export default {
  title: 'Components/Moda',
  component: Moda,
};

export const OneCard: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Moda cards={[{ card: 2, quantidade: 2 }]} />
    </Wrapper>
  </>
);

export const TwoCards: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Moda
        cards={[
          { card: 2, quantidade: 2 },
          { card: 7, quantidade: 3 },
        ]}
      />
    </Wrapper>
  </>
);

export const ThreeCards: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Moda
        cards={[
          { card: 3, quantidade: 3 },
          { card: 5, quantidade: 2 },
          { card: 7, quantidade: 3 },
        ]}
      />
    </Wrapper>
  </>
);

export const Empty: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Moda />
    </Wrapper>
  </>
);
