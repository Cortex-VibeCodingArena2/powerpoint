"use client";

import React from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const STAGES = [
  {
    step: "01",
    title: "L’équipe grandit",
    detail: "On avance vite, on se débrouille en mode freestyle.",
  },
  {
    step: "02",
    title: "Les outils s’empilent",
    detail: "L’information se disperse entre mails, fichiers et agendas.",
  },
  {
    step: "03",
    title: "Le simple devient lent",
    detail: "Des décisions évidentes commencent à prendre du temps.",
    highlight: true,
  },
] as const;

export function Slide01Problem() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-[1140px] flex-col items-center justify-center px-6 py-4 text-center sm:px-10">
      {/* Monumental Headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex flex-col items-center"
      >
        <h1 className="max-w-[20ch] text-balance text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.048em] text-[var(--text-primary)]">
          Le mode freestyle a une limite.
        </h1>
        <p className="mt-5 max-w-[44ch] text-balance text-[clamp(1.05rem,1.75vw,1.375rem)] font-medium leading-[1.35] tracking-[-0.018em] text-[var(--text-secondary)]">
          En startup, on avance vite. Puis l’entreprise grandit.
        </p>
      </motion.div>

      {/* Animated progression rule */}
      <div className="mt-12 w-full">
        <div className="relative h-px w-full overflow-hidden bg-[var(--border-hairline)]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            style={{ transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#0b0b0d]/25 via-[#0b0b0d]/55 to-[#2563eb]"
          />
        </div>

        {/* 3 crisp horizontal stages */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)] text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STAGES.map((item, idx) => {
            const isHighlight = "highlight" in item && item.highlight;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 + idx * 0.1, ease: EASE }}
                className="flex flex-col justify-between px-6 py-7"
              >
                <span
                  className={`font-mono text-[0.8125rem] font-semibold tabular-nums ${
                    isHighlight ? "text-[#2563eb]" : "text-[var(--text-tertiary)]"
                  }`}
                >
                  {item.step}
                </span>

                <div className="mt-4">
                  <h2
                    className={`text-[clamp(1.2rem,1.8vw,1.5rem)] font-semibold leading-tight tracking-[-0.028em] ${
                      isHighlight ? "text-[#2563eb]" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
