import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ShieldCheck, MapPin, Building2, Calculator, Play } from 'lucide-react';
import { COMPANY_INFO } from '../data/divipecaData';
import {
  EASE_PREMIUM,
  DUR_MED,
  BUTTON_TRANSITION_CLASS,
  primaryButtonHover,
  primaryButtonTap,
  secondaryButtonHover,
  secondaryButtonTap,
} from '../utils/motion';

const HERO_YOUTUBE_VIDEO_ID = 'UP6TcciKSzE';
const HERO_YOUTUBE_EMBED_SRC = `https://www.youtube.com/embed/${HERO_YOUTUBE_VIDEO_ID}?si=qmglc5qfsPKEAcPt&controls=1&rel=0&playsinline=1&modestbranding=1&cc_load_policy=1`;

interface HeroSectionProps {
  onOpenContact: (source?: string) => void;
  introReady?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  introReady = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToId = (id: string) => (e: React.MouseEvent) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="inicio"
      className="hero-section relative pt-5 pb-12 lg:min-h-[calc(100svh-84px)] lg:flex lg:items-center lg:py-8 xl:py-10 bg-surface-warm"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 8 }
              }
              transition={{ duration: DUR_MED, ease: EASE_PREMIUM }}
              className="hero-badge inline-flex items-center gap-2.5 self-start px-3 py-1.5 rounded-lg bg-brand-green-soft/85 border border-brand-green-muted text-brand-green text-xs font-bold tracking-tight mb-4"
            >
              <span className="inline-flex h-2.5 w-4 rounded-xs overflow-hidden border border-black/10 shrink-0" aria-hidden="true">
                <span className="w-1/3 h-full bg-brand-green" />
                <span className="w-1/3 h-full bg-white" />
                <span className="w-1/3 h-full bg-brand-red" />
              </span>
              <span>{COMPANY_INFO.experienceBadge}</span>
            </motion.div>

            <h1 className="hero-title text-3xl sm:text-4xl lg:text-[40px] xl:text-[42px] lg:leading-[1.14] font-extrabold tracking-tight text-ink mb-4 lg:mb-5 text-balance">
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={
                    introReady
                      ? { y: '0%', opacity: 1 }
                      : shouldReduceMotion
                      ? { opacity: 1 }
                      : { y: '100%', opacity: 0 }
                  }
                  transition={{ duration: DUR_MED, ease: EASE_PREMIUM }}
                  className="block"
                >
                  Eliminamos cuellos de botella logísticos
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={shouldReduceMotion ? { opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={
                    introReady
                      ? { y: '0%', opacity: 1 }
                      : shouldReduceMotion
                      ? { opacity: 1 }
                      : { y: '100%', opacity: 0 }
                  }
                  transition={{
                    duration: DUR_MED,
                    delay: shouldReduceMotion ? 0 : 0.08,
                    ease: EASE_PREMIUM,
                  }}
                  className="block text-brand-green"
                >
                  para proteger sus ventas y participación de mercado.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                duration: DUR_MED,
                delay: shouldReduceMotion ? 0 : 0.14,
                ease: EASE_PREMIUM,
              }}
              className="hero-copy text-base sm:text-[17px] text-ink-muted leading-relaxed mb-5 lg:mb-6 font-normal"
            >
              Operación continua desde 1990 respaldando fabricantes, importadores y marcas líderes
              en <strong className="font-semibold text-ink">Guárico, Anzoátegui, Sucre y Bolívar</strong> con{' '}
              <strong className="font-semibold text-ink">3.200 m²</strong> en 3 centros
              propios, <strong className="font-semibold text-ink">+1.200 posiciones de paleta</strong>,
              flota propia y estrictos protocolos de sanidad.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                duration: DUR_MED,
                delay: shouldReduceMotion ? 0 : 0.22,
                ease: EASE_PREMIUM,
              }}
              className="hero-ctas flex flex-wrap items-center gap-3 mb-6 lg:mb-7"
            >
              <motion.button
                type="button"
                onClick={() => onOpenContact('Hero - Solicitar Evaluación Logística')}
                whileHover={primaryButtonHover}
                whileTap={primaryButtonTap}
                className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-brand-green hover:bg-brand-green-hover rounded-lg ${BUTTON_TRANSITION_CLASS} cursor-pointer whitespace-nowrap shadow-sm`}
              >
                <span>Solicitar Evaluación Logística</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </motion.button>

              <motion.a
                href="#proyector"
                onClick={scrollToId('proyector')}
                whileHover={secondaryButtonHover}
                whileTap={secondaryButtonTap}
                className={`inline-flex items-center gap-2 px-4.5 py-3 text-sm font-semibold text-ink hover:text-brand-green bg-white border border-brand-green-muted hover:border-brand-green rounded-lg ${BUTTON_TRANSITION_CLASS} whitespace-nowrap cursor-pointer`}
              >
                <Calculator className="w-4 h-4 text-brand-green shrink-0" />
                <span>Abrir Proyector Mensual</span>
              </motion.a>

              <motion.a
                href="#video"
                onClick={scrollToId('video')}
                whileHover={secondaryButtonHover}
                whileTap={secondaryButtonTap}
                className={`inline-flex items-center gap-2 px-4.5 py-3 text-sm font-semibold text-ink hover:text-brand-green bg-white border border-neutral-200 hover:border-brand-green rounded-lg ${BUTTON_TRANSITION_CLASS} whitespace-nowrap cursor-pointer`}
              >
                <Play className="w-4 h-4 text-brand-red shrink-0" />
                <span>Ver video institucional</span>
              </motion.a>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={
                introReady
                  ? { opacity: 1, y: 0 }
                  : shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10 }
              }
              transition={{
                duration: DUR_MED,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: EASE_PREMIUM,
              }}
              className="hero-pillars pt-4 lg:pt-5 border-t border-brand-green-muted/70 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs"
            >
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">Protocolos de Sanidad</p>
                  <p className="text-ink-muted leading-normal">
                    Estándares BPM e inocuidad en alimento seco.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">4 Estados Clave</p>
                  <p className="text-ink-muted leading-normal">
                    Guárico, Anzoátegui, Sucre y Bolívar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 col-span-2 sm:col-span-1">
                <Building2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink">3 Centros Propios</p>
                  <p className="text-ink-muted leading-normal">
                    3.200 m² y +1.200 paletas operativas.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={
              introReady
                ? { opacity: 1, y: 0 }
                : shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 16 }
            }
            transition={{
              duration: DUR_MED,
              delay: shouldReduceMotion ? 0 : 0.14,
              ease: EASE_PREMIUM,
            }}
            className="lg:col-span-6 relative"
          >
            <div className="hero-video-shell w-full rounded-2xl overflow-hidden border border-brand-green-muted/80 shadow-md bg-black">
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={HERO_YOUTUBE_EMBED_SRC}
                  title="Video de presentación DIVIPECA"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
