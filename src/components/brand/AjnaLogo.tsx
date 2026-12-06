import React from "react";

interface AjnaMarkProps {
  className?: string;
  decorative?: boolean;
}

export function AjnaMark({ className = "h-[18px] w-auto shrink-0", decorative = true }: AjnaMarkProps) {
  return (
    <svg
      viewBox="0 0 100 64"
      fill="currentColor"
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "ajna"}
      className={className}
    >
      <path d="M0 30.5C18 16.5 34 0 50 0C66 0 82 16.5 100 30.5C81 24.5 66 8.7 50 8.7C34 8.7 19 24.5 0 30.5Z" />
      <circle cx="50" cy="31.8" r="9.6" />
      <path d="M3.5 37.4C20 49.5 34.5 64 50 64C65.5 64 80 49.5 96.5 37.4C79 41.2 65.5 55.3 50 55.3C34.5 55.3 21 41.2 3.5 37.4Z" />
    </svg>
  );
}

interface AjnaLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    gap: "gap-2",
    mark: "h-[14px] w-auto shrink-0",
    word: "text-[0.9375rem] font-semibold tracking-[-0.03em] leading-none",
  },
  md: {
    gap: "gap-2",
    mark: "h-[16px] w-auto shrink-0",
    word: "text-[1.0625rem] font-semibold tracking-[-0.03em] leading-none",
  },
  lg: {
    gap: "gap-2.5",
    mark: "h-[22px] w-auto shrink-0",
    word: "text-[1.45rem] font-semibold tracking-[-0.035em] leading-none",
  },
} as const;

export function AjnaLogo({ size = "md", className = "" }: AjnaLogoProps) {
  const styles = SIZE_STYLES[size];
  return (
    <span className={`inline-flex items-center ${styles.gap} ${className}`}>
      <AjnaMark className={styles.mark} />
      <span className={styles.word}>ajna</span>
    </span>
  );
}
