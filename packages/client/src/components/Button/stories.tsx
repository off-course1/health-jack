import React from 'react';
import GlobalStyles from '../../styles/global';
import styled from 'styled-components';
import Button from '.';
import { action } from '@storybook/addon-actions';

const Wrapper = styled.div`
  display: flex;
  > * {
    margin: 10px;
  }
`;

export default {
  title: 'Components/Button',
  component: Button,
};

export const All: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Button onClick={action('Click')}>Teste</Button>
      <Button onClick={action('Click')} type="secundary">
        Teste
      </Button>
      <Button onClick={action('Click')} type="login">
        Teste
      </Button>
    </Wrapper>
  </>
);
