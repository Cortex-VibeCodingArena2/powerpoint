"use client";

import React from "react";
import { motion } from "motion/react";
import { AjnaMark } from "@/components/brand/AjnaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Slide08Closing() {
  return (
    <div className="relative flex min-h-full w-full flex-1 flex-col items-center justify-center overflow-hidden bg-white px-6 text-center text-[#0b0b0d] sm:px-12">
      {/* Focal optical aperture emblem */}
      <motion.div
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: EASE }}
        className="mb-10"
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_18px_44px_-14px_rgba(11,11,13,0.16)] sm:h-[108px] sm:w-[108px]">
          <AjnaMark className="h-[36px] w-auto text-[#0b0b0d] sm:h-[42px]" />
        </div>
      </motion.div>

      {/* Closing statement in pure black ink with animated underline on "sous contrôle" */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        className="max-w-[22ch] text-balance text-[clamp(2.35rem,5vw,4.5rem)] font-semibold leading-[1.12] tracking-[-0.042em] text-[#0b0b0d]"
      >
        L’intelligence de votre entreprise existe déjà.{" "}
        <span className="block sm:inline">
          Ajna la rend{" "}
          <span className="relative inline-block whitespace-nowrap">
            sous contrôle
            <svg
              aria-hidden="true"
              viewBox="0 0 320 18"
              preserveAspectRatio="none"
              className="pointer-events-none absolute -bottom-1.5 left-0 h-[0.22em] w-full overflow-visible"
            >
              <motion.path
                d="M 3 12 Q 160 4 317 10"
                fill="none"
                stroke="#0b0b0d"
                strokeWidth="5.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 0.75, delay: 3.5, ease: EASE },
                  opacity: { duration: 0.12, delay: 3.5 },
                }}
              />
            </svg>
          </span>
          .
        </span>
      </motion.h1>
    </div>
  );
}
