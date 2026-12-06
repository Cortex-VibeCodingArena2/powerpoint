"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { EU_TOP_MARKETS, MARKET_TIERS } from "@/data/deck-data";

const EASE = [0.22, 1, 0.36, 1] as const;

const WHY_NOW_SIGNALS = [
  {
    figure: "35,8 %",
    label: "achètent du cloud payant",
    meta: "PME 10–50 · France · Insee TIC 2025",
  },
  {
    figure: "15 %",
    label: "structurent déjà l’IA",
    meta: "Fenêtre d’adoption grande ouverte",
  },
  {
    figure: "212 900",
    label: "PME 10–50 en France",
    meta: "Point d’entrée · 5–9 sal. hors calcul",
  },
] as const;

export function Slide04Market() {
  const [activeTier, setActiveTier] = useState<string>("som");
  const maxEuCount = EU_TOP_MARKETS[0].count;

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1260px] flex-col justify-center px-6 py-2 sm:px-10">
      {/* Headline — sans kicker */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-[26ch] text-balance text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        1,57 million de PME européennes prêtes à basculer.
      </motion.h1>

      {/* Main asymmetric editorial split */}
      <div className="mt-5 grid items-stretch gap-7 lg:grid-cols-[0.88fr_1.32fr] lg:gap-10">
        {/* Left column: Pourquoi maintenant (typographic hairline list, zero card bloat) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="flex flex-col justify-between"
        >
          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {WHY_NOW_SIGNALS.map((item, idx) => (
              <motion.div
                key={item.figure}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.14 + idx * 0.07, ease: EASE }}
                className="flex items-baseline justify-between gap-4 py-3.5"
              >
                <div>
                  <div className="font-mono text-[clamp(1.5rem,2.3vw,2.15rem)] font-semibold leading-none tracking-[-0.04em] text-[var(--text-primary)] tabular-nums">
                    {item.figure}
                  </div>
                  <div className="mt-1 text-[0.875rem] font-medium text-[var(--text-primary)]">
                    {item.label}
                  </div>
                </div>
                <span className="max-w-[18ch] text-right text-[0.75rem] leading-snug text-[var(--text-tertiary)]">
                  {item.meta}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Top 5 EU mini horizontal bar chart */}
          <div className="mt-4">
            <div className="mb-2.5 flex items-center justify-between text-[0.75rem] font-medium text-[var(--text-secondary)]">
              <span>Top 5 marchés UE-27 (10–50 salariés)</span>
              <span className="font-mono text-[var(--text-tertiary)]">Eurostat 2023</span>
            </div>
            <div className="space-y-2">
              {EU_TOP_MARKETS.map((m, idx) => {
                const widthPct = (m.count / maxEuCount) * 100;
                const isFr = "highlight" in m && m.highlight;
                return (
                  <div key={m.code} className="grid grid-cols-[78px_1fr_64px] items-center gap-3 text-[0.8125rem]">
                    <span className={isFr ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}>
                      {m.country}
                    </span>
                    <div className="h-2 overflow-hidden rounded-full bg-black/[0.06]">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.65, delay: 0.28 + idx * 0.06, ease: EASE }}
                        style={{ width: `${widthPct}%`, transformOrigin: "left" }}
                        className={`h-full rounded-full ${
                          isFr ? "bg-[#2563eb]" : "bg-[#0b0b0d]/80"
                        }`}
                      />
                    </div>
                    <span className="text-right font-mono text-[0.75rem] text-[var(--text-secondary)] tabular-nums">
                      {Math.round(m.count / 1000)} k
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right column: Interactive TAM -> SAM -> 2% TAM Funnel Monolith */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE }}
          className="ajna-obsidian-field flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 p-5 text-[#f5f5f7] shadow-[0_28px_72px_-24px_rgba(5,5,7,0.5)] sm:p-6"
        >
          <div className="relative z-10 flex items-center justify-between gap-4">
            <span className="text-[0.875rem] font-medium text-zinc-300">
              Potentiel européen · 10 à 50 salariés
            </span>
            <span className="rounded-full border border-white/14 bg-white/[0.06] px-3 py-1 font-mono text-[0.75rem] text-cyan-200 tabular-nums">
              15 sièges · 10 €/mois
            </span>
          </div>

          {/* Stepped interactive funnel bars */}
          <div className="relative z-10 my-4 space-y-2.5">
            {MARKET_TIERS.map((tier, idx) => {
              const isSelected = activeTier === tier.id;
              const isHighlight = "highlight" in tier && tier.highlight;

              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveTier(tier.id)}
                  onMouseEnter={() => setActiveTier(tier.id)}
                  className={`group block w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-cyan-200/40 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.055]"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[0.75rem] font-medium ${
                          isHighlight ? "text-cyan-200" : "text-zinc-400"
                        }`}
                      >
                        {tier.badge}
                      </span>
                      <span className="text-[0.875rem] text-zinc-300">
                        {tier.companies} PME
                      </span>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[clamp(1.35rem,2.2vw,1.95rem)] font-semibold tracking-[-0.04em] text-white tabular-nums">
                        {tier.revenue}
                      </span>
                      <span className="text-[0.75rem] text-zinc-400">{tier.unit}</span>
                    </div>
                  </div>

                  {/* Animated proportional bar */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.72, delay: 0.25 + idx * 0.1, ease: EASE }}
                      style={{ width: `${tier.widthPct}%`, transformOrigin: "left" }}
                      className={`h-full rounded-full ${
                        isHighlight
                          ? "bg-gradient-to-r from-cyan-200 to-indigo-300"
                          : "bg-white/75"
                      }`}
                    />
                  </div>

                  <p className="mt-2 text-[0.75rem] text-zinc-400">{tier.caption}</p>
                </button>
              );
            })}
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[0.75rem] text-zinc-400">
            <span>Régime établi, sans échéance · 83 % revenu outil</span>
            <span className="font-mono text-zinc-500">N : sources & limites</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
