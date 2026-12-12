import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Custom geometric orbital-sphere & neural-spark mark for LearnSphere AI.
 * Adapts automatically between Warm Ivory/Ember Orange (light) and Indigo/Cyan (dark).
 */
export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="ls-mark-bg-light" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E94B0A" />
          <stop offset="55%" stopColor="#F4770B" />
          <stop offset="100%" stopColor="#FFB000" />
        </linearGradient>
        <linearGradient id="ls-mark-bg-dark" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
      </defs>

      {/* Rounded precision badge tile */}
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        className="fill-[url(#ls-mark-bg-light)] dark:fill-[url(#ls-mark-bg-dark)]"
      />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="9.5"
        stroke="white"
        strokeOpacity="0.22"
      />

      {/* Tilted orbital rings */}
      <ellipse
        cx="20"
        cy="20"
        rx="12.5"
        ry="5.5"
        transform="rotate(-28 20 20)"
        stroke="white"
        strokeWidth="1.6"
        strokeOpacity="0.92"
      />
      <ellipse
        cx="20"
        cy="20"
        rx="12.5"
        ry="5.5"
        transform="rotate(34 20 20)"
        stroke="white"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />

      {/* Central knowledge spark core */}
      <path
        d="M20 12.6L21.75 18.25L27.4 20L21.75 21.75L20 27.4L18.25 21.75L12.6 20L18.25 18.25L20 12.6Z"
        fill="white"
      />

      {/* Orbital satellite node */}
      <circle cx="30.2" cy="13.8" r="2.1" fill="#FFF7ED" />
    </svg>
  );
}

interface BrandLogoProps {
  markSize?: number;
  textClassName?: string;
}

export function BrandLogo({
  markSize = 28,
  textClassName = 'text-base sm:text-lg font-bold tracking-tight',
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandMark size={markSize} className="shrink-0" />
      <span className={`font-display text-[#191919] dark:text-slate-100 ${textClassName}`}>
        LearnSphere <span className="ls-orange-gradient-text">AI</span>
      </span>
    </span>
  );
}
