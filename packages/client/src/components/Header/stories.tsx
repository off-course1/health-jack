import React from 'react';
import GlobalStyles from '../../styles/global';
import styled from 'styled-components';
import Header from '.';
import { action } from '@storybook/addon-actions';
import { Meta } from '@storybook/react';

export default {
  title: 'Components/Header',
  component: Header,
} as Meta;
const Template = (args) => (
  <>
    <GlobalStyles />

    <Header {...args} />
  </>
);
export const Basic = Template.bind({});
Basic.args = {
  user: { name: 'victor', owner: true },
  room: 'planes',
  onClose: action('close'),
};
const user = { name: 'victor', owner: false };
export const All: React.VFC = () => (
  <>
    <GlobalStyles />

    <Header room="planer" user={user} onClose={action('close')} />
  </>
);
