"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { AjnaMark } from "@/components/brand/AjnaLogo";
import { POSITIONING_COMPETITORS } from "@/data/deck-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide05Positioning() {
  const [selectedId, setSelectedId] = useState<string>("ajna");
  const selectedCompetitor =
    POSITIONING_COMPETITORS.find((c) => c.id === selectedId) ??
    POSITIONING_COMPETITORS[3];

  return (
    <div className="mx-auto my-auto flex w-full max-w-[960px] flex-col items-center justify-center px-6 py-2 text-[#f5f5f7] sm:px-10">
      {/* Centered Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="ajna-hero-title-glow max-w-[26ch] text-balance text-center text-[clamp(1.85rem,3.3vw,2.95rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
      >
        Gouvernée, vérifiée et prévisible. Taillée pour les PME.
      </motion.h1>

      {/* Centered Interactive 2D Positioning Matrix */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
        className="relative mt-7 flex w-full max-w-[840px] flex-col justify-between rounded-[24px] border border-white/12 bg-white/[0.035] p-5 backdrop-blur-xl sm:p-6"
      >
        {/* Matrix Plot Area */}
        <div className="relative h-[300px] w-full sm:h-[360px]">
          {/* Quadrant grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 inset-y-6 rounded-2xl border border-white/10"
          >
            {/* Sweet spot quadrant glow (top-right) */}
            <div
              className="absolute right-0 top-0 h-1/2 w-1/2 rounded-tr-2xl"
              style={{
                background:
                  "radial-gradient(circle at 78% 24%, rgba(165, 243, 252, 0.17), rgba(129, 140, 248, 0.07) 52%, transparent 78%)",
              }}
            />
            {/* Center crosshairs */}
            <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
          </div>

          {/* Axis Labels */}
          <span className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 font-mono text-[0.6875rem] tracking-[0.04em] uppercase text-cyan-200/90">
            Contrôle & Gouvernance des données ↑
          </span>
          <span className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 font-mono text-[0.6875rem] tracking-[0.04em] uppercase text-zinc-500">
            Sans cloisonnement métier
          </span>
          <span className="pointer-events-none absolute bottom-8 left-9 font-mono text-[0.6875rem] text-zinc-500">
            Lourd · Sur devis
          </span>
          <span className="pointer-events-none absolute bottom-8 right-9 font-mono text-[0.6875rem] text-cyan-200/80">
            Simple · Coût maîtrisé →
          </span>

          {/* Competitor Nodes */}
          <div className="absolute inset-x-6 inset-y-6">
            {POSITIONING_COMPETITORS.map((comp, idx) => {
              const isSelected = selectedId === comp.id;
              const leftPct = `${comp.x}%`;
              const topPct = `${100 - comp.y}%`;

              if (comp.isAjna) {
                return (
                  <motion.button
                    key={comp.id}
                    type="button"
                    onClick={() => setSelectedId(comp.id)}
                    onMouseEnter={() => setSelectedId(comp.id)}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, delay: 0.32, ease: EASE }}
                    style={{ left: leftPct, top: topPct }}
                    className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none"
                  >
                    <span className="ajna-aperture-pulse relative flex items-center gap-2.5 rounded-full border border-cyan-200/55 bg-[#050507] px-5 py-2.5 text-[#f5f5f7] transition-transform duration-200 group-hover:scale-105">
                      <AjnaMark className="h-[16px] w-auto text-cyan-200" />
                      <span className="text-[1rem] font-semibold tracking-[-0.03em]">
                        ajna
                      </span>
                    </span>
                  </motion.button>
                );
              }

              return (
                <motion.button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  onMouseEnter={() => setSelectedId(comp.id)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.14 + idx * 0.06, ease: EASE }}
                  style={{ left: leftPct, top: topPct }}
                  className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border px-3.5 py-2 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-white/40 bg-white/[0.14] text-white shadow-lg"
                      : "border-white/14 bg-[#0b0b0f]/90 text-zinc-300 hover:border-white/28 hover:text-white"
                  }`}
                >
                  <div className="whitespace-nowrap text-[0.875rem] font-medium">
                    {comp.name}
                  </div>
                  <div className="whitespace-nowrap font-mono text-[0.6875rem] text-zinc-400">
                    {comp.tag}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Interactive detail readout */}
        <motion.div
          key={selectedCompetitor.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          className="mt-4 flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-center"
        >
          <div className="text-[0.875rem]">
            <span className="font-semibold text-white">
              {selectedCompetitor.name}
            </span>
            <span className="mx-2 text-zinc-600">·</span>
            <span className="text-zinc-300">
              {selectedCompetitor.summary}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
