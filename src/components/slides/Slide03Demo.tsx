"use client";

import React from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const DEMO_FILE_ID = "1ql4T8U8nUmcvDhgGjFhoFuAoI1181e6C";

export function Slide03Demo() {
  return (
    <div className="mx-auto my-auto flex w-full max-w-[1040px] flex-col items-center justify-center px-6 py-2 sm:px-10">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="text-center text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        La démo live.
      </motion.h1>

      {/* 16:9 Direct Embedded Google Drive Player */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.58, delay: 0.1, ease: EASE }}
        className="relative mt-5 aspect-video w-full max-w-[920px] overflow-hidden rounded-[22px] border border-black/12 bg-[#050507] shadow-[0_32px_84px_-26px_rgba(5,5,7,0.45)]"
      >
        <iframe
          src={`https://drive.google.com/file/d/${DEMO_FILE_ID}/preview`}
          title="Démo Ajna"
          allow="autoplay; fullscreen"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </motion.div>
    </div>
  );
}
