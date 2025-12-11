import styled, { css } from 'styled-components';
import { CardProps, Cards } from './types.d';

export const Card = styled.div`
  height: 205px;
  width: 145px;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: transform 0.3s ease;

  ${({ small }: CardProps) =>
    small &&
    css`
      height: 35px;
      width: 25px;
      border-radius: 2px;
      > img {
        width: 15px;
      }
    `};

  ${({ type }: CardProps) => css`
    background-color: var(${Cards[type].color});
    > img {
      transform: rotate(${Cards[type].degree});
    }
  `};

  ${({ ready }: CardProps) =>
    ready &&
    css`
      background-image: linear-gradient(
        to bottom right,
        #a864cb,
        var(--base-purple)
      );
      > img {
        display: none;
      }
    `};

  ${({ hidden }: CardProps) =>
    hidden &&
    css`
      background-image: linear-gradient(to bottom right, #cecece, #787878);
      > img {
        display: none;
      }
    `};

  ${({ selected }: CardProps) =>
    selected &&
    css`
      transform: translateY(-30px);
    `};
`;

export const Icon = styled.img``;
