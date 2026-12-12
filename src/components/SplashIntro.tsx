import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SkipForward } from 'lucide-react';
import { DivipecaLogo } from './DivipecaLogo';
import { EASE_PREMIUM } from '../utils/motion';

export const DIVIPECA_INTRO_SESSION_KEY = 'divipeca_intro_seen';

interface SplashIntroProps {
  onComplete: () => void;
}

export const SplashIntro: React.FC<SplashIntroProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [isLogoPhase, setIsLogoPhase] = useState(false);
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

    const maxDurationMs = videoFailed ? 1500 : 12000;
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
          duration: 0.4,
          ease: EASE_PREMIUM,
        },
      }}
      role="status"
      aria-label="Cargando DIVIPECA"
      className={`fixed inset-0 z-50 flex items-center justify-center p-0 overflow-hidden select-none transition-colors duration-700 ease-out ${
        isLogoPhase ? 'bg-[#EFEFEF]' : 'bg-[#C8C8C8]'
      }`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finishIntro();
        }}
        aria-label="Saltar introducción"
        className="fixed top-5 right-5 sm:top-7 sm:right-8 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide text-neutral-700 bg-white/75 hover:bg-white border border-black/10 backdrop-blur-sm shadow-xs transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
      >
        <span>Saltar</span>
        <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {videoFailed ? (
        <DivipecaLogo className="h-24 sm:h-32 w-auto mix-blend-multiply" />
      ) : (
        <video
          src="/divipeca-intro.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label="DIVIPECA — Operador Logístico 3PL"
          onTimeUpdate={(e) => {
            if (!isLogoPhase && e.currentTarget.currentTime >= 3.2) {
              setIsLogoPhase(true);
            }
          }}
          onEnded={finishIntro}
          onError={() => setVideoFailed(true)}
          className="w-screen aspect-video object-contain border-0 outline-none shadow-none rounded-none bg-transparent [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] [@media(min-aspect-ratio:1/1)]:h-[100dvh] [@media(min-aspect-ratio:1/1)]:aspect-auto [@media(min-aspect-ratio:1/1)]:object-cover"
        />
      )}
    </motion.div>
  );
};
