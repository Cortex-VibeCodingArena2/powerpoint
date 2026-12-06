"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const DEMO_VIDEOS = [
  {
    id: "part-1",
    label: "Démo 1",
    fileId: "1ql4T8U8nUmcvDhgGjFhoFuAoI1181e6C",
    title: "Démo Ajna 1",
  },
  {
    id: "part-2",
    label: "Démo 2",
    fileId: "1nDLp_GCt7_SWVjaIGHsnLzOirLt5Ky3z",
    title: "Démo Ajna 2",
  },
  {
    id: "part-3",
    label: "Démo 3",
    fileId: "1lCqRgOo03776H3Cih7-piMtLUzpAmFyi",
    title: "Démo Ajna 3",
  },
] as const;

export function Slide03Demo() {
  const [activeId, setActiveId] = useState<(typeof DEMO_VIDEOS)[number]["id"]>("part-1");
  const activeVideo =
    DEMO_VIDEOS.find((v) => v.id === activeId) ?? DEMO_VIDEOS[0];

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1040px] flex-col items-center justify-center px-6 py-2 sm:px-10">
      {/* Header + 3-part switcher */}
      <div className="flex w-full max-w-[920px] flex-wrap items-center justify-between gap-4">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
        >
          La démo live.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE }}
          role="tablist"
          aria-label="Parties de la démo vidéo"
          className="inline-flex rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 shadow-xs"
        >
          {DEMO_VIDEOS.map((video) => {
            const isActive = video.id === activeId;
            return (
              <button
                key={video.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(video.id)}
                className={`relative cursor-pointer rounded-lg px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="demo-video-tab"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-[#0b0b0d]"
                  />
                )}
                <span className="relative z-10">{video.label}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* 16:9 Direct Embedded Google Drive Player */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.58, delay: 0.12, ease: EASE }}
        className="relative mt-5 aspect-video w-full max-w-[920px] overflow-hidden rounded-[22px] border border-black/12 bg-[#050507] shadow-[0_32px_84px_-26px_rgba(5,5,7,0.45)]"
      >
        <iframe
          key={activeVideo.fileId}
          src={`https://drive.google.com/file/d/${activeVideo.fileId}/preview`}
          title={activeVideo.title}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </motion.div>
    </div>
  );
}
