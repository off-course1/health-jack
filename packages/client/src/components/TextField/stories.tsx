import React from 'react';
import GlobalStyles from '../../styles/global';
import styled from 'styled-components';
import TextField from '.';
import { action } from '@storybook/addon-actions';

const Wrapper = styled.div`
  display: flex;
  > * {
    margin: 10px;
  }
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 30%;
  width: 100%;
`;

export default {
  title: 'Components/TextField',
  component: TextField,
};

export const All: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <TextContainer>
        <TextField label="Teste" value="Teste" onChange={action('Teste')} />
        <TextField white label="Teste" value="" onChange={action('Teste')} />
      </TextContainer>
    </Wrapper>
  </>
);
