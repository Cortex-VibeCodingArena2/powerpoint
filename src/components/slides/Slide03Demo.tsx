"use client";

import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { Play, Upload } from "lucide-react";
import { AjnaMark } from "@/components/brand/AjnaLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * URL de la vidéo de démo (.mp4 direct ou lien Google Drive /preview).
 * Laisser vide tant que le lien Google Drive n'est pas intégré.
 */
const DEMO_VIDEO_URL = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL?.trim() || "";

function isGoogleDrivePreview(url: string) {
  return url.includes("drive.google.com");
}

export function Slide03Demo() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [localVideoUrl, setLocalVideoUrl] = useState<string>("");

  const activeUrl = localVideoUrl || DEMO_VIDEO_URL;

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) return;
    const objectUrl = URL.createObjectURL(file);
    setLocalVideoUrl(objectUrl);
  };

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1040px] flex-col items-center justify-center px-6 py-2 sm:px-10">
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="text-center text-[clamp(1.85rem,3.3vw,2.95rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
      >
        La démo live.
      </motion.h1>

      {/* 16:9 Cinema Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        className="ajna-obsidian-field relative mt-6 aspect-video w-full max-w-[900px] overflow-hidden rounded-[24px] border border-black/12 shadow-[0_32px_84px_-26px_rgba(5,5,7,0.45)]"
      >
        {activeUrl ? (
          isGoogleDrivePreview(activeUrl) ? (
            <iframe
              src={activeUrl}
              title="Démo vidéo Ajna"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="relative z-10 h-full w-full border-0"
            />
          ) : (
            <video
              src={activeUrl}
              controls
              playsInline
              className="relative z-10 h-full w-full bg-black object-contain"
            />
          )
        ) : (
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center text-[#f5f5f7]">
            <div className="ajna-aperture-pulse flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-xl">
              <Play className="ml-1 h-7 w-7 text-white" aria-hidden="true" />
            </div>

            <div className="mt-6 flex items-center gap-2.5 text-zinc-300">
              <AjnaMark className="h-[15px] w-auto text-white" />
              <span className="text-[1rem] font-medium text-white">
                Vidéo de démo en attente du lien Google Drive (.mp4)
              </span>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept="video/mp4,video/*"
              aria-label="Charger une vidéo locale"
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/16 bg-white/[0.07] px-4 py-2 text-[0.8125rem] font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.13] hover:text-white"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Charger un .mp4 local</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
