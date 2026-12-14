"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import MirrorStage from "@/components/showcase/MirrorStage";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { createModernCar } from "@/components/models/ModernCar";

type Cta = { text: string; href?: string };

type HeroColumnGridProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

const HeroColumnGrid = ({
  title = "WM Gutachtenzentrale – Ihr Kfz Sachverständiger in Düsseldorf & NRW",
  description = "Zertifizierte Kfz-Unfallgutachten, Wertgutachten, Leasingrückgabe & Beweissicherung. Neutral, unabhängig und rund um die Uhr erreichbar.",
  primaryButton = { text: "Jetzt Gutachten anfordern / 24h Service", href: "#contact" },
  scrollHint = "24/7 Notdienst • Tel: 0211 / 20529948",
  introDelay = 0,
  ariaLabel = "Hero section mit 3D Fahrzeug",
  className = "",
}: HeroColumnGridProps) => {
  const modernCarModel = useMemo(() => createModernCar(), []);

  return (
    <section aria-label={ariaLabel} className={`relative min-h-[95svh] lg:min-h-svh w-full bg-deep text-white overflow-hidden flex flex-col justify-between pt-[7.5rem] pb-[2.5rem] ${className}`}>
      {/* 3D Mirror Stage background */}
      <div className="absolute inset-0 z-0">
        <MirrorStage
          model={modernCarModel}
          title="WM GUTACHTENZENTRALE"
          glow="#2563eb"
          angle={-25}
          tilt={4}
          swing={28}
          light={1.1}
          titleClassName="text-white/[0.07] font-extrabold tracking-widest font-heading select-none pointer-events-none"
        />
        {/* Soft dark vignette overlays for maximum text legibility */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/80 pointer-events-none" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-deep/90 to-transparent pointer-events-none" />
      </div>

      {/* Grid line accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-[1] w-full -translate-x-1/2 max-w-[var(--max-w)] px-4">
        <div className="h-full w-full border-x border-white/5 flex justify-between">
          <div className="w-px h-full bg-white/5 hidden md:block" />
          <div className="w-px h-full bg-white/5 hidden lg:block" />
        </div>
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[var(--max-w)] px-4 my-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: introDelay }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/40 text-accent font-mono text-xs uppercase font-semibold tracking-wider mb-6 backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          <span>Zertifiziertes Kfz-Sachverständigenbüro • Düsseldorf & NRW</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.1 }}
          className="max-w-4xl font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-balance"
        >
          {title}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.2 }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-slate-200 font-normal leading-relaxed text-balance drop-shadow-sm"
          >
            {description}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" />
          <a
            href="tel:021120529948"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all backdrop-blur-md w-full sm:w-auto"
          >
            <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>Hotline: 0211 / 20529948</span>
          </a>
        </motion.div>
      </div>

      {/* Hero Bottom Feature Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: introDelay + 0.4 }}
        className="relative z-10 mx-auto w-full max-w-[var(--max-w)] px-4 mt-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-white/10 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>100% Neutral & Unabhängig</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Kostenlos für Geschädigte</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Vor-Ort Service in ganz NRW</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Fertigstellung in 24h</span>
          </div>
        </div>

        {scrollHint && (
          <p className="mt-4 text-center font-mono text-xs uppercase tracking-wider text-accent font-semibold">
            {scrollHint}
          </p>
        )}
      </motion.div>
    </section>
  );
};

export default HeroColumnGrid;
