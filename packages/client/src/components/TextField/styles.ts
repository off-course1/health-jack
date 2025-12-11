import { TextFieldProps } from './types.d';
import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  position: relative;
  width: 100%;
  color: var(--base-dark-gray);
  border-bottom: 2px solid var(--base-dark-gray);

  ${({ white }: Pick<TextFieldProps, 'white'>) =>
    white &&
    css`
      color: white;
      border-bottom: 2px solid white;
    `}
`;

export const TextField = styled.input`
  font-size: var(--small);
  display: block;
  height: 60px;
  width: 100%;
  border: none;
  background-color: transparent;
  padding-top: 35px;
  transition: 250ms;
  color: inherit;

  &:focus {
    outline: none;
    border-bottom: 1px;
  }
`;

export const Label = styled.label`
  position: absolute;
  top: 0;
  cursor: text;
  font-size: var(--medium);

  ${TextField}:focus + & {
    font-weight: 700;
  }
`;
