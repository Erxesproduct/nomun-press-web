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
  const mutedColor = variant === "dark" ? "text-ink-muted" : "text-paper/60";
  const textColor = variant === "dark" ? "text-ink" : "text-paper";
  const markColor = variant === "dark" ? "#1B56E8" : "#FFFFFF";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Authentic NOMUN PRESS folded-ribbon 'N' emblem */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 27.5V10.5C6 8.2 7.8 6.5 10.1 6.5C11.4 6.5 12.6 7.1 13.4 8.2L22.5 19.6V8.5L29.5 15.5V27.5C29.5 29.8 27.7 31.5 25.4 31.5C24.1 31.5 22.9 30.9 22.1 29.8L13 18.4V29.5L6 27.5Z"
          fill={markColor}
        />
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
