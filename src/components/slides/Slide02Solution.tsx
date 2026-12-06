"use client";

import React from "react";
import { motion } from "motion/react";
import { AjnaMark } from "@/components/brand/AjnaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    number: "01",
    title: "L’information",
    body: "Rassemblée au même endroit et mise à jour automatiquement. Chacun accède uniquement à ce qu’il a le droit de voir.",
  },
  {
    number: "02",
    title: "Les processus",
    body: "Quelle étape suivre, qui doit valider. Si une étape est oubliée ou faite deux fois, Ajna vous alerte.",
  },
  {
    number: "03",
    title: "Le juridique",
    body: "Posez une question avant d’agir. Si un risque apparaît, Ajna prévient de lui-même.",
    emphasis: "L’outil prévient, l’humain décide.",
  },
] as const;

export function Slide02Solution() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-[1180px] flex-col justify-center px-6 py-2 sm:px-10">
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-[24ch] text-balance text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        Ajna aide les PME et startups sur trois points.
      </motion.h1>

      {/* 3 pure hairline columns */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
        className="mt-9 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
      >
        {PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.number}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18 + idx * 0.08, ease: EASE }}
            className="flex flex-col justify-between px-6 py-7 first:sm:pl-0 last:sm:pr-0"
          >
            <div>
              <span className="font-mono text-[0.75rem] font-semibold text-[var(--text-tertiary)] tabular-nums">
                {pillar.number}
              </span>
              <h2 className="mt-3 text-[clamp(1.3rem,2vw,1.65rem)] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                {pillar.title}
              </h2>
              <p className="mt-3 text-[0.9375rem] leading-[1.55] text-[var(--text-secondary)]">
                {pillar.body}
              </p>
            </div>

            {"emphasis" in pillar && pillar.emphasis && (
              <p className="mt-4 text-[0.9375rem] font-semibold tracking-[-0.015em] text-[#2563eb]">
                {pillar.emphasis}
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom obsidian lockup strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.36, ease: EASE }}
        className="ajna-obsidian-field mt-8 flex flex-wrap items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/12 px-6 py-4.5 text-[#f5f5f7] shadow-[0_20px_50px_-20px_rgba(5,5,7,0.45)]"
      >
        <div className="relative z-10 flex items-center gap-3.5">
          <AjnaMark className="h-[16px] w-auto shrink-0 text-white" />
          <p className="text-[0.9375rem] font-medium text-white sm:text-[1.0625rem]">
            Vous gardez vos outils actuels. Ajna se branche directement dessus.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
