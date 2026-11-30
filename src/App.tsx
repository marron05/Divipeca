import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { SplashIntro } from './components/SplashIntro';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { VirtuousCircleSection } from './components/VirtuousCircleSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { AlliancesSection } from './components/AlliancesSection';
import { ProyectorSection } from './components/ProyectorSection';
import { VideoSection } from './components/VideoSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalPageView, LegalDocType } from './components/LegalPageView';
import { ProjectedLeadData } from './types';

function resolveLegalRouteFromLocation(): LegalDocType | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/privacidad' || hash === '#privacidad') return 'privacidad';
  if (path === '/terminos' || hash === '#terminos') return 'terminos';
  return null;
}

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(
    () => resolveLegalRouteFromLocation() === null
  );
  const [contactSource, setContactSource] = useState<string>('General');
  const [projectedLead, setProjectedLead] = useState<ProjectedLeadData | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType | null>(() =>
    resolveLegalRouteFromLocation()
  );

  useEffect(() => {
    const syncFromBrowser = () => {
      setActiveLegalDoc(resolveLegalRouteFromLocation());
    };
    window.addEventListener('popstate', syncFromBrowser);
    window.addEventListener('hashchange', syncFromBrowser);
    return () => {
      window.removeEventListener('popstate', syncFromBrowser);
      window.removeEventListener('hashchange', syncFromBrowser);
    };
  }, []);

  const scrollToAnchor = useCallback((anchor: string) => {
    const id = anchor.replace(/^#/, '');
    window.setTimeout(() => {
      if (!id || id === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  }, []);

  const handleOpenLegal = useCallback((doc: LegalDocType) => {
    setShowSplash(false);
    setActiveLegalDoc(doc);
    const targetPath = `/${doc}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleCloseLegal = useCallback(
    (targetAnchor?: string) => {
      setActiveLegalDoc(null);
      const nextUrl = targetAnchor ? `/${targetAnchor}` : '/';
      window.history.pushState(null, '', nextUrl);
      if (targetAnchor) {
        scrollToAnchor(targetAnchor);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [scrollToAnchor]
  );

  const handleNavigateAnchor = useCallback(
    (anchor: string) => {
      if (activeLegalDoc) {
        handleCloseLegal(anchor);
      } else {
        scrollToAnchor(anchor);
      }
    },
    [activeLegalDoc, handleCloseLegal, scrollToAnchor]
  );

  const handleOpenContact = useCallback(
    (source?: string) => {
      setContactSource(source || 'General');
      if (activeLegalDoc) {
        handleCloseLegal('#contacto');
        return;
      }
      const contactEl = document.getElementById('contacto');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activeLegalDoc, handleCloseLegal]
  );

  const handleTransferProjection = (data: ProjectedLeadData) => {
    setProjectedLead(data);
    setContactSource(`Proyector Mensual · ${data.toneladasMes} Ton/Mes (${data.sedeLabel})`);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-surface-warm text-ink flex flex-col font-sans selection:bg-brand-green selection:text-white">
        {/* Clean non-blocking brand intro */}
        <AnimatePresence>
          {showSplash && <SplashIntro onComplete={() => setShowSplash(false)} />}
        </AnimatePresence>

        {/* Top Bar Navigation */}
        <Navbar
          onOpenContact={handleOpenContact}
          onNavigateAnchor={handleNavigateAnchor}
        />

        {/* Main Executive Content or Legal Page */}
        <main className="flex-1">
          {activeLegalDoc ? (
            <LegalPageView
              doc={activeLegalDoc}
              onBack={handleCloseLegal}
              onSwitchDoc={handleOpenLegal}
            />
          ) : (
            <>
              {/* Hero */}
              <HeroSection onOpenContact={handleOpenContact} introReady={!showSplash} />

              {/* 01. Trayectoria y KPIs */}
              <StatsSection onOpenContact={handleOpenContact} />

              {/* 02. Diagnóstico 3PL — Cuellos de Botella vs. Solución DIVIPECA */}
              <VirtuousCircleSection onOpenContact={handleOpenContact} />

              {/* 03. Cobertura y Sedes + 04. Respaldo Operativo (Flota + 4 Pilares) */}
              <FacilitiesSection onOpenContact={handleOpenContact} />

              {/* Alianzas Comerciales de Largo Plazo */}
              <AlliancesSection />

              {/* 05. Proyector Mensual de Capacidad */}
              <ProyectorSection onTransferToContact={handleTransferProjection} />

              {/* Video institucional */}
              <VideoSection />

              {/* 06. Contacto Ejecutivo */}
              <ContactSection
                selectedSource={contactSource}
                projectedLead={projectedLead}
                onOpenLegal={handleOpenLegal}
              />
            </>
          )}
        </main>

        {/* Corporate B2B Footer */}
        <Footer onOpenLegal={handleOpenLegal} />
      </div>
    </MotionConfig>
  );
}
