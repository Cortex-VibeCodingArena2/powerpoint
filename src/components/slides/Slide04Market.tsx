"use client";

import React from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const WHY_NOW_SIGNALS = [
  {
    figure: "35,8 %",
    label: "achètent du cloud payant",
    meta: "France · Insee TIC 2025",
  },
  {
    figure: "15 %",
    label: "structurent déjà l’IA",
    meta: "France · Insee TIC 2025",
  },
  {
    figure: "212 900",
    label: "PME 10–50 en France",
    meta: "Insee 2024 · 5–9 sal. hors calcul",
  },
] as const;

export function Slide04Market() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-[1100px] flex-col items-center justify-center px-6 py-4 text-center sm:px-10">
      {/* Monumental Hero Figure */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.62, ease: EASE }}
        className="flex flex-col items-center"
      >
        <h1 className="text-[clamp(3.75rem,8.8vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-[var(--text-primary)] tabular-nums">
          1,57 million
        </h1>
        <p className="mt-5 text-[clamp(1.25rem,2.3vw,1.9rem)] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--text-secondary)]">
          de PME européennes de 10 à 50 salariés.
        </p>
      </motion.div>

      {/* Hairline-divided 3-column key market signals */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, delay: 0.14, ease: EASE }}
        className="mt-14 grid w-full grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {WHY_NOW_SIGNALS.map((item, idx) => (
          <motion.div
            key={item.figure}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.22 + idx * 0.08, ease: EASE }}
            className="flex flex-col items-center px-6 py-7"
          >
            <div className="font-mono text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.045em] text-[var(--text-primary)] tabular-nums">
              {item.figure}
            </div>
            <div className="mt-3 text-[1rem] font-medium text-[var(--text-primary)]">
              {item.label}
            </div>
            <div className="mt-1.5 font-mono text-[0.75rem] text-[var(--text-tertiary)]">
              {item.meta}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.42, ease: EASE }}
        className="mt-6 font-mono text-[0.75rem] text-[var(--text-tertiary)]"
      >
        UE-27 · Eurostat 2023 · Appuyez sur N pour les sources détaillées
      </motion.p>
    </div>
  );
}
