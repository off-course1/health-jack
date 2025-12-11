import styled, { css } from 'styled-components';
import { PilarProps, pilares } from './types.d';

export const Wrapper = styled.div`
  width: 135px;
  height: 150px;
  border-radius: 15px;
  display: flex;
  padding: 30px 0 10px 0;
  flex-direction: column;
  color: #fff;
  justify-content: space-around;
  align-items: center;
  cursor: pointer;

  ${({ type }: PilarProps) => css`
    background-color: var(${pilares[type].color});
  `};

  ${({ disabled }: PilarProps) =>
    disabled &&
    css`
      background-color: var(--base-light-gray);
    `};
`;

export const Icon = styled.img``;

export const Title = styled.span`
  font-size: var(--medium);
  font-weight: 500;
`;
