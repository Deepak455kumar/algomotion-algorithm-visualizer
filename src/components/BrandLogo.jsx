import React from 'react';

export function BrandLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="brand-logo-svg"
    >
      <defs>
        <linearGradient id="algomotion-left-leg" x1="8" y1="42" x2="26" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="55%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
        <linearGradient id="algomotion-right-leg" x1="22" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="50%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
        <linearGradient id="algomotion-crossbar" x1="14" y1="30" x2="36" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="50%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#FB923C" />
        </linearGradient>
      </defs>
      <path
        d="M10 40L21.5 9.5C22.4 7.2 25.6 7.2 26.5 9.5L22.5 20L15.8 40C15.1 41.9 12.9 42.6 11.2 41.8C9.9 41.2 9.5 41.1 10 40Z"
        fill="url(#algomotion-left-leg)"
      />
      <path
        d="M21.8 9.2C22.7 7.1 25.5 7.1 26.4 9.2L38.6 39.4C39.4 41.3 38 43.3 36 43.3C34.5 43.3 33.2 42.4 32.6 41L21.8 14.2V9.2Z"
        fill="url(#algomotion-right-leg)"
      />
      <rect
        x="14.5"
        y="27"
        width="19"
        height="5.6"
        rx="2.8"
        fill="url(#algomotion-crossbar)"
      />
      <path
        d="M10.5 40.5L22.2 9.4C22.9 7.6 25.3 7.6 26 9.4L37.8 40.5"
        stroke="url(#algomotion-right-leg)"
        strokeWidth="6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      />
      <path
        d="M10.5 40.5L23.5 9"
        stroke="url(#algomotion-left-leg)"
        strokeWidth="6.8"
        strokeLinecap="round"
      />
      <rect
        x="15"
        y="27.2"
        width="18"
        height="5.4"
        rx="2.7"
        fill="url(#algomotion-crossbar)"
      />
    </svg>
  );
}
