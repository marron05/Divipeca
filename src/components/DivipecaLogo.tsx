import React, { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { IMAGES } from '../data/divipecaData';

interface DivipecaLogoProps {
  className?: string;
  animated?: boolean;
}

export const DivipecaLogo: React.FC<DivipecaLogoProps> = ({
  className = 'h-12 w-auto',
  animated = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  if (!animated || shouldReduceMotion || videoFailed) {
    return (
      <img
        src={IMAGES.logoPlaque}
        alt="DIVIPECA — Operador Logístico 3PL"
        className={`object-contain select-none block ${className}`}
      />
    );
  }

  return (
    <video
      src="/divipeca-logo-animado.mp4"
      poster={IMAGES.logoPlaque}
      autoPlay
      muted
      playsInline
      preload="auto"
      aria-label="DIVIPECA — Operador Logístico 3PL"
      onError={() => setVideoFailed(true)}
      className={`object-contain select-none block mix-blend-multiply bg-transparent ${className}`}
    />
  );
};
