"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutGrid,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { AjnaLogo } from "@/components/brand/AjnaLogo";
import {
  ACTIVE_SLIDES,
  RESERVED_SLIDES,
  type SlideDefinition,
} from "@/data/deck-data";
import { Slide01Problem } from "@/components/slides/Slide01Problem";
import { Slide02Solution } from "@/components/slides/Slide02Solution";
import { Slide03Demo } from "@/components/slides/Slide03Demo";
import { Slide04Market } from "@/components/slides/Slide04Market";
import { Slide05Positioning } from "@/components/slides/Slide05Positioning";
import { Slide06BusinessModel } from "@/components/slides/Slide06BusinessModel";
import { Slide07Team } from "@/components/slides/Slide07Team";
import { Slide08Closing } from "@/components/slides/Slide08Closing";

const EASE = [0.22, 1, 0.36, 1] as const;

const SLIDE_COMPONENTS: Record<string, React.ComponentType> = {
  "slide-01": Slide01Problem,
  "slide-02": Slide02Solution,
  "slide-03": Slide03Demo,
  "slide-04": Slide04Market,
  "slide-05": Slide05Positioning,
  "slide-06": Slide06BusinessModel,
  "slide-07": Slide07Team,
  "slide-08": Slide08Closing,
};

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: EASE,
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    scale: 0.99,
    transition: {
      duration: 0.26,
      ease: [0.4, 0, 1, 1] as const,
    },
  }),
};

export function PitchDeck() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showOverview, setShowOverview] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentSlide: SlideDefinition = ACTIVE_SLIDES[index] ?? ACTIVE_SLIDES[0];
  const isObsidian = currentSlide.theme === "obsidian";
  const ActiveComponent = SLIDE_COMPONENTS[currentSlide.id] ?? Slide04Market;

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(ACTIVE_SLIDES.length - 1, nextIndex));
      if (clamped === index) return;
      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);
    },
    [index],
  );

  const goNext = useCallback(() => {
    goTo(index + 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    goTo(index - 1);
  }, [goTo, index]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape") {
        setShowOverview(false);
        setShowNotes(false);
        return;
      }

      if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setShowOverview((v) => !v);
        return;
      }

      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        setShowNotes((v) => !v);
        return;
      }

      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        void toggleFullscreen();
        return;
      }

      if (showOverview) return;

      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.key === "PageDown"
      ) {
        e.preventDefault();
        goNext();
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowUp" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        goPrev();
      } else if (e.key >= "1" && e.key <= "8") {
        goTo(Number(e.key) - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, goTo, showOverview, toggleFullscreen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative flex h-dvh w-screen flex-col overflow-hidden transition-colors duration-500 ${
          isObsidian
            ? "ajna-obsidian-field text-[#f5f5f7]"
            : currentSlide.theme === "white"
              ? "bg-white text-[#0b0b0d]"
              : "ajna-studio-field text-[var(--text-primary)]"
        }`}
      >
        {/* ===================================================================
            TOP DECK CHROME: Adaptive Apple Frosted Glass (Obsidian / Studio)
           =================================================================== */}
        <header className="relative z-30 flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goTo(0)}
              aria-label="Revenir à la première slide"
              className="cursor-pointer transition-opacity hover:opacity-80"
            >
              <AjnaLogo
                size="sm"
                className={isObsidian ? "text-[#f5f5f7]" : "text-[var(--text-primary)]"}
              />
            </button>
          </div>

          {/* Center slide identifier: keeps slide H1 free of eyebrows */}
          <div className="flex items-center gap-2.5 font-mono text-[0.75rem]">
            <span
              className={`rounded-md px-2 py-0.5 font-semibold tabular-nums ${
                isObsidian
                  ? "bg-white/[0.10] text-cyan-200"
                  : "bg-black/[0.06] text-[var(--text-primary)]"
              }`}
            >
              [{currentSlide.code}]
            </span>
            <span
              className={`font-sans text-[0.8125rem] font-medium ${
                isObsidian ? "text-zinc-300" : "text-[var(--text-secondary)]"
              }`}
            >
              {currentSlide.label}
            </span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              title="Notes jury & chiffres sourcés (N)"
              aria-label="Afficher les notes jury"
              className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[0.75rem] font-medium transition-colors ${
                showNotes
                  ? isObsidian
                    ? "border-cyan-200/45 bg-cyan-200/15 text-cyan-100"
                    : "border-[#0b0b0d] bg-[#0b0b0d] text-white"
                  : isObsidian
                    ? "border-white/14 bg-white/[0.06] text-zinc-300 hover:border-white/28 hover:text-white"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sources</span>
            </button>

            <button
              type="button"
              onClick={() => setShowOverview(true)}
              title="Vue d'ensemble (G)"
              aria-label="Ouvrir la vue d'ensemble des slides"
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                isObsidian
                  ? "border-white/14 bg-white/[0.06] text-zinc-300 hover:border-white/28 hover:text-white"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              title="Plein écran (F)"
              aria-label={isFullscreen ? "Quitter le plein écran" : "Passer en plein écran"}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                isObsidian
                  ? "border-white/14 bg-white/[0.06] text-zinc-300 hover:border-white/28 hover:text-white"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        {/* ===================================================================
            MAIN SLIDE STAGE
           =================================================================== */}
        <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.section
              key={currentSlide.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              aria-label={`Slide ${currentSlide.code} : ${currentSlide.label}`}
              className="flex min-h-full w-full flex-col"
            >
              <ActiveComponent />
            </motion.section>
          </AnimatePresence>
        </main>

        {/* ===================================================================
            BOTTOM FLOATING CONTROL DOCK: Adaptive Ajna Glass Pill
           =================================================================== */}
        <footer className="pointer-events-none relative z-30 flex h-16 shrink-0 items-center justify-center px-4 pb-2">
          <nav
            aria-label="Navigation des slides"
            className={`ajna-nav-glass pointer-events-auto inline-flex items-center gap-1.5 rounded-2xl px-2.5 py-1.5 ${
              isObsidian
                ? "ajna-nav-glass-obsidian text-[#f5f5f7]"
                : "ajna-nav-glass-canvas text-[var(--text-primary)]"
            }`}
          >
            <button
              type="button"
              onClick={goPrev}
              disabled={index === 0}
              aria-label="Slide précédente"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                isObsidian ? "hover:bg-white/10" : "hover:bg-black/[0.06]"
              }`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1 px-1">
              {ACTIVE_SLIDES.map((slide, idx) => {
                const isActive = idx === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Aller à la slide ${slide.code} ${slide.label}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`relative flex h-8 cursor-pointer items-center gap-1.5 rounded-xl px-2.5 font-mono text-[0.75rem] font-medium transition-colors ${
                      isActive
                        ? isObsidian
                          ? "text-[#050507]"
                          : "text-white"
                        : isObsidian
                          ? "text-zinc-400 hover:text-white"
                          : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="deck-active-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className={`absolute inset-0 rounded-xl ${
                          isObsidian ? "bg-white" : "bg-[#0b0b0d]"
                        }`}
                      />
                    )}
                    <span className="relative z-10 tabular-nums">{slide.code}</span>
                    {isActive && (
                      <span className="relative z-10 hidden font-sans text-[0.75rem] font-medium sm:inline">
                        {slide.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={index === ACTIVE_SLIDES.length - 1}
              aria-label="Slide suivante"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
                isObsidian ? "hover:bg-white/10" : "hover:bg-black/[0.06]"
              }`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </footer>

        {/* ===================================================================
            JURY NOTES & SOURCED DATA DRAWER (N)
           =================================================================== */}
        <AnimatePresence>
          {showNotes && currentSlide.juryNotes && (
            <motion.aside
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.28, ease: EASE }}
              aria-label="Notes jury et sources"
              className="fixed bottom-20 right-4 top-20 z-40 flex w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[22px] border border-white/14 bg-[#0b0b0f]/94 p-5 text-[#f5f5f7] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div>
                  <div className="font-mono text-[0.6875rem] text-cyan-200">
                    [{currentSlide.code}] · Notes Jury
                  </div>
                  <h2 className="mt-0.5 text-[0.9375rem] font-semibold text-white">
                    {currentSlide.juryNotes.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotes(false)}
                  aria-label="Fermer les notes"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/14 bg-white/[0.06] text-zinc-300 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 flex-1 space-y-5 overflow-y-auto pr-1 text-[0.8125rem] leading-relaxed">
                <div>
                  <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-emerald-400">
                    Chiffres sourcés
                  </h3>
                  <ul className="mt-2 space-y-2 text-zinc-200">
                    {currentSlide.juryNotes.sourced.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-cyan-200">
                    Hypothèses déclarées
                  </h3>
                  <ul className="mt-2 space-y-2 text-zinc-300">
                    {currentSlide.juryNotes.hypotheses.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {currentSlide.juryNotes.limits && (
                  <div>
                    <h3 className="font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-amber-400">
                      Limites & points de vigilance
                    </h3>
                    <ul className="mt-2 space-y-2 text-zinc-300">
                      {currentSlide.juryNotes.limits.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* ===================================================================
            SLIDE OVERVIEW OVERLAY (G): Shows reserved 01-03 + active 04-08
           =================================================================== */}
        <AnimatePresence>
          {showOverview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050507]/92 p-6 text-[#f5f5f7] backdrop-blur-2xl sm:p-10"
            >
              <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between">
                <div className="flex items-center gap-3">
                  <AjnaLogo size="md" className="text-white" />
                  <span className="text-[0.875rem] text-zinc-400">
                    Architecture du pitch (01 → 08)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  aria-label="Fermer la vue d'ensemble"
                  className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 text-[0.8125rem] text-zinc-200 hover:bg-white/[0.12]"
                >
                  <span>Fermer</span>
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mx-auto my-auto grid w-full max-w-[1160px] grid-cols-2 gap-4 sm:grid-cols-4">
                {RESERVED_SLIDES.map((slide) => (
                  <div
                    key={slide.id}
                    className="flex flex-col justify-between rounded-2xl border border-dashed border-white/16 bg-white/[0.02] p-5 opacity-60"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.75rem] text-zinc-400">
                        [{slide.code}]
                      </span>
                      <span className="rounded-full border border-white/14 px-2 py-0.5 font-mono text-[0.625rem] uppercase text-zinc-400">
                        À ajouter
                      </span>
                    </div>
                    <div className="mt-6">
                      <div className="text-[1rem] font-semibold text-zinc-300">
                        {slide.label}
                      </div>
                      <p className="mt-1 text-[0.75rem] text-zinc-500">
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                ))}

                {ACTIVE_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        goTo(idx);
                        setShowOverview(false);
                      }}
                      className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 ${
                        isCurrent
                          ? "border-cyan-200/55 bg-white/[0.12] shadow-[0_0_32px_-8px_rgba(165,243,252,0.35)]"
                          : "border-white/14 bg-white/[0.05] hover:border-white/30 hover:bg-white/[0.09]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[0.75rem] font-semibold text-cyan-200">
                          [{slide.code}]
                        </span>
                        <span className="font-mono text-[0.625rem] uppercase text-zinc-400">
                          {slide.theme === "obsidian" ? "Obsidian" : "Studio"}
                        </span>
                      </div>
                      <div className="mt-6">
                        <div className="text-[1rem] font-semibold text-white">
                          {slide.label}
                        </div>
                        <p className="mt-1 text-[0.75rem] text-zinc-400">
                          {slide.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 font-mono text-[0.75rem] text-zinc-500">
                <span>← / → / Espace : naviguer</span>
                <span>1–8 : accès direct · N : sources jury · F : plein écran</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
