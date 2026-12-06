"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { AjnaMark } from "@/components/brand/AjnaLogo";
import { POSITIONING_COMPETITORS } from "@/data/deck-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide05Positioning() {
  const [selectedId, setSelectedId] = useState<string>("ajna");

  return (
    <div className="mx-auto my-auto flex w-full max-w-[960px] flex-col items-center justify-center px-6 py-2 text-[var(--text-primary)] sm:px-10">
      {/* Centered Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-[26ch] text-balance text-center text-[clamp(1.85rem,3.3vw,2.95rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        Gouvernée, vérifiée et prévisible. Taillée pour les PME.
      </motion.h1>

      {/* Centered Interactive 2D Positioning Matrix (Studio Light Monochrome) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
        className="glass-elevated relative mt-7 flex w-full max-w-[840px] flex-col justify-between rounded-[24px] p-5 sm:p-7"
      >
        {/* Matrix Plot Area */}
        <div className="relative h-[330px] w-full sm:h-[390px]">
          {/* Quadrant grid + crisp central axes with arrowheads */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-2 top-8 rounded-2xl border border-black/14 bg-[var(--bg-surface-subtle)]/75"
          >
            {/* Sweet spot quadrant tint (top-right) */}
            <div
              className="absolute right-0 top-0 h-1/2 w-1/2 rounded-tr-2xl"
              style={{
                background:
                  "radial-gradient(circle at 78% 24%, rgba(37, 99, 235, 0.085), rgba(11, 11, 13, 0.03) 54%, transparent 80%)",
              }}
            />

            {/* Orthogonal central axes with sharp arrowheads */}
            <svg
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              {/* Horizontal axis */}
              <line
                x1="14"
                y1="250"
                x2="984"
                y2="250"
                stroke="#0b0b0d"
                strokeOpacity="0.34"
                strokeWidth="2"
              />
              {/* Vertical axis */}
              <line
                x1="500"
                y1="486"
                x2="500"
                y2="16"
                stroke="#0b0b0d"
                strokeOpacity="0.34"
                strokeWidth="2"
              />
            </svg>

            {/* Top arrowhead */}
            <div
              className="absolute left-1/2 top-2 -translate-x-1/2"
              style={{
                width: 0,
                height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderBottom: "8px solid rgba(11, 11, 13, 0.45)",
              }}
            />
            {/* Right arrowhead */}
            <div
              className="absolute right-2 top-1/2 -translate-y-1/2"
              style={{
                width: 0,
                height: 0,
                borderTop: "5px solid transparent",
                borderBottom: "5px solid transparent",
                borderLeft: "8px solid rgba(11, 11, 13, 0.45)",
              }}
            />
          </div>

          {/* Axis Labels */}
          <span className="pointer-events-none absolute left-1/2 top-0.5 -translate-x-1/2 font-mono text-[0.75rem] font-semibold tracking-[0.03em] uppercase text-[#0b0b0d]">
            Contrôle & gouvernance des données ↑
          </span>
          <span className="pointer-events-none absolute bottom-5 left-8 font-mono text-[0.75rem] font-semibold text-[#0b0b0d]">
            ← Lourd · Sur devis
          </span>
          <span className="pointer-events-none absolute bottom-5 right-8 font-mono text-[0.75rem] font-semibold text-[#0b0b0d]">
            Simple · Coût maîtrisé →
          </span>

          {/* Competitor Nodes */}
          <div className="absolute inset-x-4 bottom-2 top-8">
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
                    <span className="relative flex items-center gap-2.5 rounded-full bg-[#0b0b0d] px-5 py-2.5 text-white shadow-[0_14px_34px_-10px_rgba(11,11,13,0.45)] ring-4 ring-black/[0.06] transition-transform duration-200 group-hover:scale-105">
                      <AjnaMark className="h-[16px] w-auto text-white" />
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
                      ? "border-[#0b0b0d]/35 bg-white text-[var(--text-primary)] shadow-[0_12px_28px_-12px_rgba(11,11,13,0.22)]"
                      : "border-[var(--border-hairline)] bg-white/90 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <div className="whitespace-nowrap text-[0.875rem] font-medium text-[var(--text-primary)]">
                    {comp.name}
                  </div>
                  <div className="whitespace-nowrap font-mono text-[0.6875rem] text-[var(--text-tertiary)]">
                    {comp.tag}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
