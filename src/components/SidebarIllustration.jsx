import React from 'react';

export function SidebarIllustration() {
  return (
    <div className="sidebar-illustration" aria-hidden="true">
      <svg
        viewBox="0 0 240 165"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sidebar-illustration-svg"
      >
        <defs>
          <linearGradient id="leaf-gold" x1="28" y1="20" x2="72" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id="leaf-teal" x1="65" y1="45" x2="95" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <linearGradient id="screen-grad" x1="108" y1="54" x2="205" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#4338CA" />
          </linearGradient>
          <linearGradient id="book-top" x1="18" y1="98" x2="108" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
          <linearGradient id="book-bottom" x1="14" y1="118" x2="112" y2="148" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
        </defs>

        {/* Soft ambient glow */}
        <ellipse cx="120" cy="146" rx="102" ry="13" fill="#6D28D9" opacity="0.14" />

        {/* Decorative foliage behind books */}
        <path
          d="M52 102C34 78 32 45 58 22C68 48 64 78 52 102Z"
          fill="url(#leaf-gold)"
        />
        <path
          d="M48 100C26 90 14 70 18 52C36 58 46 76 48 100Z"
          fill="#FB923C"
        />
        <path
          d="M58 102C64 80 78 62 96 56C94 76 80 94 58 102Z"
          fill="url(#leaf-teal)"
        />

        {/* Laptop body & screen */}
        <g transform="rotate(5 156 96)">
          <rect
            x="108"
            y="54"
            width="92"
            height="64"
            rx="8"
            fill="#1E1B4B"
          />
          <rect
            x="113"
            y="59"
            width="82"
            height="54"
            rx="5"
            fill="url(#screen-grad)"
          />
          {/* Code symbol </> */}
          <path
            d="M143 79L134 86L143 93"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M165 79L174 86L165 93"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M157 76L151 96"
            stroke="#FDBA74"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Laptop base */}
          <path
            d="M98 118H208L216 128C217 130 215.5 132 213 132H93C90.5 132 89 130 90 128L98 118Z"
            fill="#C4B5FD"
          />
          <rect x="142" y="121" width="24" height="3" rx="1.5" fill="#7C3AED" opacity="0.5" />
        </g>

        {/* Bottom hardcover book */}
        <path
          d="M18 124L74 112L116 126L62 142L18 124Z"
          fill="url(#book-bottom)"
        />
        <path
          d="M18 124V135L62 152L116 136V126L62 142L18 124Z"
          fill="#1E1B4B"
        />
        <path
          d="M62 140L113 125V133L62 149V140Z"
          fill="#FEF3C7"
        />

        {/* Top coral hardcover book */}
        <path
          d="M24 106L74 94L110 107L62 121L24 106Z"
          fill="url(#book-top)"
        />
        <path
          d="M24 106V116L62 131L110 117V107L62 121L24 106Z"
          fill="#BE123C"
        />
        <path
          d="M62 120L107 107V114L62 128V120Z"
          fill="#FFFBEB"
        />
      </svg>
    </div>
  );
}
