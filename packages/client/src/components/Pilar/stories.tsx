import React from 'react';
import GlobalStyles from '../../styles/global';
import Pilar from './index';
import styled from 'styled-components';
import { action } from '@storybook/addon-actions';

const Wrapper = styled.div`
  display: flex;
  > * {
    margin: 10px;
  }
`;

export default {
  title: 'Components/Pilar',
  component: Pilar,
};

export const All: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Pilar type="negocio" onClick={action('negocio')} />
      <Pilar type="cultura" onClick={action('cultura')} />
      <Pilar type="organizacional" onClick={action('organizacional')} />
      <Pilar type="tecnico" onClick={action('tecnico')} />
    </Wrapper>
  </>
);

export const Disabled: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Pilar type="negocio" disabled onClick={action('negocio')} />
      <Pilar type="cultura" disabled onClick={action('cultura')} />
      <Pilar
        type="organizacional"
        disabled
        onClick={action('organizacional')}
      />
      <Pilar type="tecnico" disabled onClick={action('tecnico')} />
    </Wrapper>
  </>
);

export const OneSelected: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Pilar type="negocio" disabled onClick={action('negocio')} />
      <Pilar type="cultura" onClick={action('cultura')} />
      <Pilar
        type="organizacional"
        disabled
        onClick={action('organizacional')}
      />
      <Pilar type="tecnico" disabled onClick={action('tecnico')} />
    </Wrapper>
  </>
);
