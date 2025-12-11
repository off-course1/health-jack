import styled, { css } from 'styled-components';

export const Button = styled.button`
  border-radius: 5px;
  width: 176px;
  height: 42px;
  background-color: var(--base-purple);
  border: 1px solid var(--base-purple);
  color: white;
  font-size: var(--medium);

  ${({ color }) =>
    color === 'secondary' &&
    css`
      background-color: white;
      color: var(--base-purple);
      border: 2px solid;
    `}

  ${({ color }) =>
    color === 'login' &&
    css`
      background-color: white;
      color: var(--base-purple);
      border: none;
      font: italic normal 800 24px/29px Roboto;
      box-shadow: 2px 4px 6px #00000029;
    `}

  &:hover {
    cursor: pointer;
    background-color: ${({ color }) =>
      color !== 'primary' && color !== undefined ? '#eeeeee' : '#4d1e65'};
  }
`;
