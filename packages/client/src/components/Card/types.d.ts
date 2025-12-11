export const Cards = {
  1: { degree: '135deg', color: '--base-red' },
  2: { degree: '90deg', color: '--base-red' },
  3: { degree: '45deg', color: '--base-red' },
  4: { degree: '135deg', color: '--base-yellow' },
  5: { degree: '90deg', color: '--base-yellow' },
  6: { degree: '45deg', color: '--base-yellow' },
  7: { degree: '135deg', color: '--base-green' },
  8: { degree: '90deg', color: '--base-green' },
  9: { degree: '45deg', color: '--base-green' },
};

export type CardProps = {
  type: keyof typeof Cards;
  ready?: boolean;
  hidden?: boolean;
  small?: boolean;
  selected?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
};
