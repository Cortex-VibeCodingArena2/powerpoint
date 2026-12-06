"use client";

import React from "react";
import { motion } from "motion/react";
import { AjnaMark } from "@/components/brand/AjnaLogo";
import { ObsidianHorizonCanvas } from "@/components/deck/ObsidianHorizonCanvas";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide08Closing() {
  return (
    <div className="relative flex min-h-full w-full flex-1 flex-col items-center justify-center overflow-hidden px-6 text-center text-[#f5f5f7] sm:px-12">
      {/* Live concentric orbital stipple field (Ajna signature) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
        <ObsidianHorizonCanvas density="normal" />
      </div>

      {/* Subtle radial dark vignette behind text for guaranteed contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 56% 48% at 50% 50%, rgba(5, 5, 7, 0.86) 0%, rgba(5, 5, 7, 0.42) 60%, transparent 100%)",
        }}
      />

      {/* Focal optical aperture emblem */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative z-10 mb-9"
      >
        <div className="ajna-aperture-pulse relative flex h-16 w-16 items-center justify-center rounded-full border border-white/22 bg-[#08080c]/90 backdrop-blur-xl sm:h-[74px] sm:w-[74px]">
          <AjnaMark className="h-[22px] w-auto text-[#f5f5f7] sm:h-[26px]" />
        </div>
      </motion.div>

      {/* The single unforgettable closing sentence */}
      <motion.h1
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, delay: 0.12, ease: EASE }}
        className="ajna-hero-title-glow relative z-10 max-w-[22ch] text-balance text-[clamp(2.25rem,4.9vw,4.35rem)] font-semibold leading-[1.09] tracking-[-0.042em]"
      >
        L’intelligence de votre entreprise existe déjà.{" "}
        <span className="text-cyan-200">
          Ajna la rend actionnable, vérifiée et sous contrôle.
        </span>
      </motion.h1>
    </div>
  );
}
