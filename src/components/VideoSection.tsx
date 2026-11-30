import React from 'react';
import { Play, ArrowRight, CheckCircle2 } from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'WTRqhosjOzw';

const YOUTUBE_EMBED_SRC = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?controls=1&rel=0&playsinline=1&modestbranding=1&cc_load_policy=1`;

export const VideoSection: React.FC = () => {
  return (
    <section
      id="video"
      className="py-20 sm:py-24 bg-surface border-t border-brand-green-muted/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="text-xs font-semibold uppercase tracking-wider text-brand-green mb-2.5 flex items-center gap-2">
            <Play className="w-3.5 h-3.5 text-brand-red" />
            <span>Operación DIVIPECA · Recorrido audiovisual</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-ink mb-3 text-balance">
            Video institucional
          </h2>

          <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-normal">
            Recorra nuestras operaciones en tiempo real: recepción y estiba en 3 centros propios, preparación ágil bajo normas BPM y despacho en flota propia hacia Guárico, Anzoátegui, Sucre y Bolívar.
          </p>
        </div>

        {/* Non-overlapping 2-column executive video + consolidated KPIs layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Clean 16:9 YouTube Player (ZERO overlays over the frame) */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="rounded-2xl border border-brand-green-muted/80 bg-surface-alt p-2 sm:p-3 shadow-sm flex-1 flex flex-col justify-center">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black">
                <iframe
                  src={YOUTUBE_EMBED_SRC}
                  title="Video institucional DIVIPECA"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Executive Consolidated KPIs Card (placed beside video, never on top) */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex-1 rounded-2xl bg-surface-warm border border-brand-green-muted/80 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-brand-green-muted/60">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-full h-2 w-2 bg-brand-red shrink-0" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ink">
                      Indicadores Reales Consolidados
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-brand-green bg-brand-green-soft border border-brand-green-muted px-2 py-0.5 rounded shrink-0">
                    Desde 1990
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-4 mb-5">
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Lead time prom.
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-brand-green font-mono tabular-nums">
                      0,70 días
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Nivel OTIF
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-brand-green font-mono tabular-nums">
                      99,5%
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Clientes activos
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-ink font-mono tabular-nums">
                      +850
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Volumen mensual
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-ink font-mono tabular-nums">
                      +550 Ton/Mes
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Infraestructura
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-ink font-mono tabular-nums">
                      3.200 m² · 3 centros
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-brand-green-muted/60">
                    <span className="text-[10px] uppercase tracking-wide text-ink-muted block">
                      Estiba nominal
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-ink font-mono tabular-nums">
                      +1.200 paletas
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs text-ink-muted">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                    <span>Barcelona (1.200 m²), Ciudad Bolívar (1.100 m²) y Valle de la Pascua (900 m²).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-green shrink-0 mt-0.5" />
                    <span>Flota propia dedicada de 5T a 12T y vigilancia CCTV 24 horas.</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="px-5 pb-4">
                  <a
                    href="#proyector"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-brand-green hover:bg-brand-green-hover rounded-lg transition-colors"
                  >
                    <span>Simular capacidad en Proyector 3PL</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <div className="bg-brand-green-dark text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] border-t border-brand-green/40">
                  <span className="text-brand-green-muted font-semibold uppercase tracking-wider text-[10px]">
                    Corredor Operativo
                  </span>
                  <span className="font-semibold tracking-tight text-white">
                    Guárico · Anzoátegui · Sucre · Bolívar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
