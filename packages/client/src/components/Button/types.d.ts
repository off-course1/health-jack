import React from 'react';

export type ButtonProps = {
  children?: React.ReactNode;
  type?: 'primary' | 'secondary' | 'login';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
};
