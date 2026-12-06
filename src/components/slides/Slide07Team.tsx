"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Camera, RotateCcw } from "lucide-react";
import { PrismCard } from "@/components/deck/PrismCard";
import { TEAM_MEMBERS, type TeamMember } from "@/data/deck-data";

const EASE = [0.22, 1, 0.36, 1] as const;
const STORAGE_KEY = "ajna-deck-team-photos-v1";

const SHIPPED_METRICS = [
  "32 heures",
  "5 microservices",
  "RAG hybride pgvector",
  "Google Workspace live",
] as const;

function PortraitFrame({
  member,
  customSrc,
  onUpload,
  onReset,
}: {
  member: TeamMember;
  customSrc?: string;
  onUpload: (slug: string, dataUrl: string) => void;
  onReset: (slug: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [staticLoaded, setStaticLoaded] = useState(false);
  const [staticFailed, setStaticFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || "";
  const staticPath = `${basePath}/team/${member.slug}.jpg`;
  const activeSrc = customSrc || (!staticFailed ? staticPath : undefined);
  const showImage = Boolean(customSrc) || (staticLoaded && !staticFailed);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpload(member.slug, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files?.[0]);
      }}
      className="relative aspect-[4/3.8] w-full overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[#0b0b0e]"
    >
      {/* Hidden static file probe so dropping public/team/<slug>.jpg works automatically */}
      {!customSrc && !staticFailed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={staticPath}
          alt={member.name}
          onLoad={() => setStaticLoaded(true)}
          onError={() => setStaticFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            staticLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Custom local uploaded preview */}
      {customSrc && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={customSrc}
          alt={member.name}
          className="h-full w-full object-cover"
        />
      )}

      {/* Refined optical glass placeholder while awaiting portrait */}
      {!showImage && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-4"
          style={{
            background: `radial-gradient(circle at 50% 24%, ${member.accent}, transparent 66%), linear-gradient(180deg, #131319 0%, #07070a 100%)`,
          }}
        >
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-200 ${
              isDragging
                ? "scale-105 border-cyan-200/70 bg-cyan-200/15"
                : "border-white/16 bg-white/[0.06]"
            }`}
          >
            <span className="font-mono text-[1.125rem] font-semibold tracking-[-0.02em] text-white">
              {member.initials}
            </span>
          </div>
          <span className="mt-3 font-mono text-[0.6875rem] text-zinc-400">
            /team/{member.slug}.jpg
          </span>
        </div>
      )}

      {/* Hover / click photo picker overlay */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label={`Importer la photo de ${member.name}`}
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = "";
        }}
        className="hidden"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`absolute inset-x-2.5 bottom-2.5 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[0.75rem] font-medium backdrop-blur-md transition-all duration-200 ${
          showImage
            ? "border-white/20 bg-black/55 text-white opacity-0 hover:bg-black/75 group-hover:opacity-100 focus-visible:opacity-100"
            : "border-white/14 bg-white/[0.08] text-zinc-200 hover:border-white/30 hover:bg-white/[0.15]"
        }`}
      >
        <Camera className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{activeSrc && showImage ? "Changer" : "Ajouter photo"}</span>
      </button>

      {customSrc && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReset(member.slug);
          }}
          title="Réinitialiser la photo"
          aria-label={`Réinitialiser la photo de ${member.name}`}
          className="absolute right-2.5 top-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export function Slide07Team() {
  const [photos, setPhotos] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, string>;
        if (parsed && typeof parsed === "object") {
          setPhotos(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleUpload = (slug: string, dataUrl: string) => {
    setPhotos((prev) => {
      const next = { ...prev, [slug]: dataUrl };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const handleReset = (slug: string) => {
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="mx-auto my-auto flex w-full max-w-[1280px] flex-col justify-center px-6 py-2 sm:px-10">
      {/* Header row: Title + crisp 32h delivery badges */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="max-w-[24ch] text-balance text-[clamp(1.85rem,3.2vw,2.85rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--text-primary)]"
        >
          5 bâtisseurs. 32 heures. Un produit en production.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="flex flex-wrap items-center gap-2"
        >
          {SHIPPED_METRICS.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-[0.75rem] text-[var(--text-secondary)]"
            >
              {chip}
            </span>
          ))}
        </motion.div>
      </div>

      {/* 5-column team gallery */}
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {TEAM_MEMBERS.map((member, idx) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 + idx * 0.06, ease: EASE }}
          >
            <PrismCard className="group glass-elevated flex h-full flex-col rounded-[20px] p-3">
              <PortraitFrame
                member={member}
                customSrc={photos[member.slug]}
                onUpload={handleUpload}
                onReset={handleReset}
              />

              <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h2 className="text-[1rem] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-primary)]">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-[0.8125rem] font-medium text-[#2563eb]">
                    {member.role}
                  </p>
                  <p className="mt-2 text-[0.75rem] leading-relaxed text-[var(--text-secondary)]">
                    {member.delivered}
                  </p>
                </div>

                <div className="mt-3 border-t border-[var(--border-hairline)] pt-2 font-mono text-[0.6875rem] text-[var(--text-tertiary)]">
                  {member.scope}
                </div>
              </div>
            </PrismCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
