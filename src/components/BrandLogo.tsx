import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  subtitle?: string;
}

export function BrandLogo({
  variant = "dark",
  showSubtitle = false,
  subtitle = "PRINTING & PUBLISHING",
}: BrandLogoProps) {
  const primaryFill = variant === "dark" ? "#141413" : "#FAF8F4";
  const mutedColor = variant === "dark" ? "text-ink-muted" : "text-paper/60";
  const textColor = variant === "dark" ? "text-ink" : "text-paper";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Custom geometric folded-sheet & registration mark emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          stroke={primaryFill}
          strokeWidth="1.5"
        />
        {/* Stylized architectural 'N' formed by folded paper planes */}
        <path
          d="M9.5 26V10H12.4L22.6 22.2V10H25.5V26H22.6L12.4 13.8V26H9.5Z"
          fill={primaryFill}
        />
        {/* Vermilion registration stamp dot */}
        <circle cx="28.5" cy="7.5" r="2.2" fill="#C83E2B" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[19px] font-semibold tracking-[0.14em] uppercase ${textColor}`}
        >
          NOMUN PRESS
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-mono text-[9.5px] tracking-[0.22em] uppercase ${mutedColor}`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
