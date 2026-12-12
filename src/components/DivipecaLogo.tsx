import React from 'react';
import { IMAGES } from '../data/divipecaData';

interface DivipecaLogoProps {
  className?: string;
}

export const DivipecaLogo: React.FC<DivipecaLogoProps> = ({
  className = 'h-12 w-auto',
}) => {
  return (
    <img
      src={IMAGES.logoPlaque}
      alt="DIVIPECA — Operador Logístico 3PL"
      className={`object-contain select-none block ${className}`}
    />
  );
};
