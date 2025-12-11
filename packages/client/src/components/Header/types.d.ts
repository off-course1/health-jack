import React from 'react';
type headerProp = {
  room: string;
  owner?: boolean;
  userName: string;
  onClose: (e: React.MouseEvent<HTMLImageElement>) => void;
};
