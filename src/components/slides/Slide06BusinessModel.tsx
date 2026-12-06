"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/deck/AnimatedNumber";
import { REVENUE_SCENARIOS, type RevenueScenario } from "@/data/deck-data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide06BusinessModel() {
  const [scenarioId, setScenarioId] = useState<RevenueScenario["id"]>("tam");
  const scenario =
    REVENUE_SCENARIOS.find((s) => s.id === scenarioId) ?? REVENUE_SCENARIOS[2];

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1260px] flex-col justify-center px-6 py-2 sm:px-10">
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="max-w-[28ch] text-balance text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        Un socle SaaS récurrent. Une IA à l’usage, plafonnée.
      </motion.h1>

      <div className="mt-6 grid items-stretch gap-7 lg:grid-cols-[0.95fr_1.15fr] lg:gap-9">
        {/* Left: Authentic Ajna Obsidian Pricing Monolith (echoes LandingPage.tsx) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="ajna-obsidian-field flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/14 p-6 text-[#f5f5f7] shadow-[0_28px_72px_-24px_rgba(5,5,7,0.52)] sm:p-7"
        >
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[0.875rem] font-medium text-zinc-300">
                Abonnement Ajna
              </span>
              <span className="rounded-full border border-white/14 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[0.75rem] text-cyan-200">
                83 % du CA
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-mono text-[clamp(3.25rem,5.4vw,4.75rem)] font-semibold leading-none tracking-[-0.07em] text-white tabular-nums">
                10 €
              </span>
              <span className="text-[0.9375rem] text-zinc-300">
                / siège / mois
              </span>
            </div>

            <p className="mt-2.5 text-[0.875rem] text-zinc-400">
              Connecteurs, gouvernance, processus & alertes. Sans crédit IA inclus.
            </p>
          </div>

          {/* Option IA + BYOK split */}
          <div className="relative z-10 mt-6 rounded-2xl border border-white/14 bg-white/[0.065] p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.9375rem] font-semibold text-white">
                Option IA · Mistral UE
              </span>
              <span className="font-mono text-[0.75rem] text-cyan-200">
                Coût × 1,3
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/12 pt-4 text-[0.8125rem]">
              <div>
                <div className="text-zinc-400">Plafond mensuel</div>
                <div className="mt-1 font-mono font-semibold text-white">
                  10 € max / mois
                </div>
              </div>
              <div>
                <div className="text-zinc-400">Clés client (BYOK)</div>
                <div className="mt-1 font-mono font-semibold text-white">
                  Inclus · 0 € marge IA
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-3 font-mono text-[0.6875rem] text-zinc-400">
              <span>Small 4 : 0,15 $ / 0,60 $</span>
              <span>Large 4 : 0,70 $ / 2,10 $</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Interactive Scale & Revenue Engine */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
          className="glass-elevated flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
        >
          {/* Scenario selector pills */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-[0.875rem] font-medium text-[var(--text-secondary)]">
                Projection en régime établi
              </span>
              <div
                role="tablist"
                aria-label="Scénarios de part de marché"
                className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-subtle)] p-1"
              >
                {REVENUE_SCENARIOS.map((s) => {
                  const active = s.id === scenarioId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScenarioId(s.id)}
                      className={`relative cursor-pointer rounded-lg px-3 py-1.5 text-[0.75rem] font-medium transition-colors ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="bm-scenario-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-lg bg-[#0b0b0d]"
                        />
                      )}
                      <span className="relative z-10">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hero animated Total Revenue */}
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
              <div>
                <div className="text-[0.8125rem] text-[var(--text-tertiary)]">
                  {scenario.sublabel}
                </div>
                <div className="mt-1 font-mono text-[clamp(2.75rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.05em] text-[var(--text-primary)]">
                  <AnimatedNumber
                    value={scenario.totalRevenueM}
                    decimals={1}
                    prefix="≈ "
                    suffix=" M€"
                  />
                </div>
              </div>
              <div className="text-right font-mono text-[0.8125rem] text-[var(--text-secondary)] tabular-nums">
                <div>
                  <AnimatedNumber value={scenario.companies} /> PME clientes
                </div>
                <div className="mt-0.5 text-[var(--text-tertiary)]">
                  <AnimatedNumber value={scenario.seats} /> sièges actifs
                </div>
              </div>
            </div>
          </div>

          {/* Animated Revenue Mix Bar (83% Tool vs 17% AI) */}
          <div className="my-5">
            <div className="mb-2 flex items-center justify-between text-[0.75rem] font-medium">
              <span className="text-[var(--text-primary)]">
                Socle SaaS · 83 %
              </span>
              <span className="text-[#2563eb]">
                IA à l’usage · 17 %
              </span>
            </div>
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-black/[0.06]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
                style={{ width: "83%", transformOrigin: "left" }}
                className="h-full bg-[#0b0b0d]"
              />
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
                style={{ width: "17%", transformOrigin: "left" }}
                className="h-full bg-[#2563eb]"
              />
            </div>
          </div>

          {/* 3 crisp unit breakdown metrics */}
          <div className="grid grid-cols-3 gap-4 border-t border-[var(--border-hairline)] pt-5">
            <div>
              <div className="text-[0.75rem] text-[var(--text-tertiary)]">
                Revenu outil
              </div>
              <div className="mt-1 font-mono text-[1.25rem] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                <AnimatedNumber value={scenario.toolRevenueM} decimals={1} suffix=" M€" />
              </div>
              <div className="mt-0.5 text-[0.6875rem] text-[var(--text-tertiary)]">
                1 800 € / an / PME
              </div>
            </div>

            <div>
              <div className="text-[0.75rem] text-[var(--text-tertiary)]">
                IA facturée
              </div>
              <div className="mt-1 font-mono text-[1.25rem] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
                <AnimatedNumber value={scenario.aiRevenueM} decimals={1} suffix=" M€" />
              </div>
              <div className="mt-0.5 text-[0.6875rem] text-[var(--text-tertiary)]">
                ~2 € / siège / mois
              </div>
            </div>

            <div>
              <div className="text-[0.75rem] text-[var(--text-tertiary)]">
                Marge IA nette
              </div>
              <div className="mt-1 font-mono text-[1.25rem] font-semibold tracking-[-0.03em] text-[#16a34a]">
                <AnimatedNumber value={scenario.aiMarginM} decimals={scenario.aiMarginM < 1 ? 2 : 1} suffix=" M€" />
              </div>
              <div className="mt-0.5 text-[0.6875rem] text-[var(--text-tertiary)]">
                23 % du facturé IA
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
