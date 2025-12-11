import React from 'react';
import GlobalStyles from '../../styles/global';
import Card from './index';
import styled from 'styled-components';
import { Meta } from '@storybook/react';
import { action } from '@storybook/addon-actions';

const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  > * {
    margin: 10px;
  }
`;

export default {
  title: 'Components/Card',
  component: Card,
} as Meta;

const Template = (args) => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Card {...args} />
    </Wrapper>
  </>
);

export const Basic = Template.bind({});
Basic.args = {
  type: 1,
  onClick: action('card selected'),
};

export const Small: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Card small type={1} />
      <Card small type={2} hidden />
      <Card small type={3} />
      <Card small type={4} />
      <Card small type={5} />
      <Card small type={6} ready />
      <Card small type={7} />
      <Card small type={8} />
      <Card small type={9} />
    </Wrapper>
  </>
);

export const Normal: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Card type={1} />
      <Card type={2} />
      <Card type={3} />
      <Card type={4} />
      <Card type={5} />
      <Card type={6} />
      <Card type={7} />
      <Card type={8} />
      <Card type={9} />
    </Wrapper>
  </>
);

export const ReadyOrHidden: React.VFC = () => (
  <>
    <GlobalStyles />
    <Wrapper>
      <Card type={1} hidden />
      <Card type={2} ready />
      <Card type={3} hidden />
      <Card type={4} ready />
      <Card type={5} hidden />
      <Card type={6} ready />
      <Card type={7} hidden />
      <Card type={8} ready />
      <Card type={9} ready />
    </Wrapper>
  </>
);
