"use client";

import React from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const POTENTIALS = [
  {
    id: "france",
    label: "Potentiel France",
    share: "2 %",
    amount: "≈ 6,8 M€",
  },
  {
    id: "eu-sam",
    label: "Potentiel EU SAM",
    share: "2 %",
    amount: "≈ 33,5 M€",
  },
  {
    id: "eu-tam",
    label: "Potentiel EU TAM",
    share: "2 %",
    amount: "≈ 68 M€",
    highlight: true,
  },
] as const;

export function Slide06BusinessModel() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-[1160px] flex-col justify-center px-6 py-2 sm:px-10">
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-[28ch] text-balance text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        Un socle SaaS récurrent. Une IA à l’usage, plafonnée.
      </motion.h1>

      <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        {/* Left: Clean Ajna Obsidian Pricing Monolith */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="ajna-obsidian-field flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/14 p-7 text-[#f5f5f7] shadow-[0_28px_72px_-24px_rgba(5,5,7,0.52)] sm:p-8"
        >
          <div className="relative z-10">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[clamp(3.75rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.07em] text-white tabular-nums">
                10 €
              </span>
              <span className="text-[1rem] text-zinc-300">
                / siège / mois
              </span>
            </div>

            <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed text-zinc-400">
              Connecteurs, gouvernance, processus & alertes. Sans crédit IA inclus.
            </p>
          </div>

          <div className="relative z-10 mt-8 rounded-2xl border border-white/14 bg-white/[0.065] p-5">
            <div className="text-[1rem] font-semibold text-white">
              Option IA · Mistral UE
            </div>

            <div className="mt-3.5 border-t border-white/12 pt-3.5 text-[0.875rem]">
              <div className="text-zinc-400">Plafond mensuel</div>
              <div className="mt-1 font-mono text-[1.0625rem] font-semibold text-white">
                10 € max / mois
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: 3 clean potential figures (France, EU SAM, EU TAM) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          className="flex flex-col justify-center"
        >
          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {POTENTIALS.map((item, idx) => {
              const isHighlight = "highlight" in item && item.highlight;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, delay: 0.2 + idx * 0.08, ease: EASE }}
                  className="flex items-baseline justify-between gap-6 py-7"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[1.125rem] font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-[1.25rem]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[0.75rem] text-[var(--text-tertiary)]">
                      {item.share}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`font-mono text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums ${
                        isHighlight ? "text-[#2563eb]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {item.amount}
                    </span>
                    <span className="text-[0.8125rem] text-[var(--text-tertiary)]">
                      / an
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
