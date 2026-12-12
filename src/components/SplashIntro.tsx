import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DivipecaLogo } from './DivipecaLogo';
import { IMAGES } from '../data/divipecaData';
import { EASE_PREMIUM } from '../utils/motion';

export const DIVIPECA_INTRO_SESSION_KEY = 'divipeca_intro_seen';

interface SplashIntroProps {
  onComplete: () => void;
}

export const SplashIntro: React.FC<SplashIntroProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      window.sessionStorage.setItem(DIVIPECA_INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (shouldReduceMotion) {
      finishIntro();
      return;
    }

    const maxDurationMs = videoFailed ? 1100 : 5200;
    const timer = window.setTimeout(finishIntro, maxDurationMs);
    return () => window.clearTimeout(timer);
  }, [finishIntro, shouldReduceMotion, videoFailed]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.35,
          ease: EASE_PREMIUM,
        },
      }}
      onClick={finishIntro}
      role="status"
      aria-label="Cargando DIVIPECA"
      className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center px-6 select-none cursor-pointer"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: EASE_PREMIUM }}
        className="flex flex-col items-center text-center"
      >
        <div className="mb-4 flex items-center justify-center">
          {videoFailed ? (
            <DivipecaLogo className="h-24 sm:h-28 w-auto" />
          ) : (
            <video
              src="/divipeca-logo-animado.mp4"
              poster={IMAGES.logoPlaque}
              autoPlay
              muted
              playsInline
              preload="auto"
              aria-label="DIVIPECA — Operador Logístico 3PL"
              onEnded={finishIntro}
              onError={() => setVideoFailed(true)}
              className="w-48 sm:w-56 aspect-square object-contain mix-blend-multiply bg-transparent"
            />
          )}
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="font-bold text-brand-green">Desde 1990</span>
          <span className="text-brand-red font-bold" aria-hidden="true">·</span>
          <span className="text-ink-muted font-semibold">Operador Logístico 3PL</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
