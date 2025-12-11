import React from 'react';
import tecnico from './icons/tecnico.svg';
import cultura from './icons/cultura.svg';
import negocio from './icons/negocio.svg';
import organizacional from './icons/organizacional.svg';
import { Pilar } from '@health-jack/types';

export const pilares = {
  negocio: {
    title: 'Negócio',
    icon: negocio,
    color: '--base-yellow',
  },
  tecnico: {
    title: 'Técnico',
    icon: tecnico,
    color: '--base-orange',
  },
  cultura: {
    title: 'Cultura',
    icon: cultura,
    color: '--base-purple',
  },
  organizacional: {
    title: 'Organizacional',
    icon: organizacional,
    color: '--base-green',
  },
};

export type PilarProps = {
  type: Pilar;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
};
