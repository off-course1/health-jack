import React from 'react';

export type TextFieldProps = {
  name: string;
  white?: boolean;
  label?: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
};
