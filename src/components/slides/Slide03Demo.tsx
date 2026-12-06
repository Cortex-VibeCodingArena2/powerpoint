"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const DEMO_VIDEOS = [
  {
    id: "video-1",
    label: "Vidéo 1",
    fileId: "1ql4T8U8nUmcvDhgGjFhoFuAoI1181e6C",
    title: "Démo Ajna - Vidéo 1",
  },
  {
    id: "video-2",
    label: "Vidéo 2",
    fileId: "1nDLp_GCt7_SWVjaIGHsnLzOirLt5Ky3z",
    title: "Démo Ajna - Vidéo 2",
  },
  {
    id: "video-3",
    label: "Vidéo 3",
    fileId: "1lCqRgOo03776H3Cih7-piMtLUzpAmFyi",
    title: "Démo Ajna - Vidéo 3",
  },
] as const;

export function Slide03Demo() {
  const [activeId, setActiveId] = useState<(typeof DEMO_VIDEOS)[number]["id"]>("video-1");
  const activeVideo =
    DEMO_VIDEOS.find((v) => v.id === activeId) ?? DEMO_VIDEOS[0];

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1160px] flex-col justify-center px-6 py-2 sm:px-10">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        La démo live.
      </motion.h1>

      {/* Video on the left + switcher buttons directly on the right */}
      <div className="mt-5 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center lg:gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.58, delay: 0.08, ease: EASE }}
          className="relative aspect-video w-full flex-1 overflow-hidden rounded-[22px] border border-black/12 bg-[#050507] shadow-[0_32px_84px_-26px_rgba(5,5,7,0.45)]"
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

        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
          role="tablist"
          aria-label="Choix de la vidéo de démo"
          className="flex shrink-0 flex-row gap-2.5 lg:w-[152px] lg:flex-col"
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
                className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-[0.875rem] font-medium transition-all duration-200 lg:flex-none lg:justify-start ${
                  isActive
                    ? "border-[#0b0b0d] bg-[#0b0b0d] text-white shadow-[0_12px_28px_-12px_rgba(11,11,13,0.45)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Play
                  className={`h-3.5 w-3.5 shrink-0 ${isActive ? "fill-white text-white" : "text-[var(--text-tertiary)]"}`}
                  aria-hidden="true"
                />
                <span>{video.label}</span>
              </button>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
