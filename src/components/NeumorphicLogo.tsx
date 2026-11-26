import React from 'react';

interface NeumorphicLogoProps {
  className?: string;
  size?: number;
}

export const NeumorphicLogo: React.FC<NeumorphicLogoProps> = ({ className = '', size = 110 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full filter drop-shadow-[0_12px_16px_rgba(37,99,235,0.35)]"
      >
        <defs>
          {/* Main Blue Swirl Gradient */}
          <linearGradient id="blueGradient" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="35%" stopColor="#2563eb" />
            <stop offset="70%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#0f2b82" />
          </linearGradient>

          {/* White Pearl Swirl Gradient */}
          <linearGradient id="pearlWhiteGradient" x1="40" y1="20" x2="130" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#f0f6ff" />
            <stop offset="85%" stopColor="#bfdbfe" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>

          {/* Cyan Glow Accent */}
          <linearGradient id="cyanAccent" x1="30" y1="30" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#a5f3fc" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.1" />
          </linearGradient>

          {/* Gloss shine filter */}
          <filter id="glossShadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Outer Back Ribbon / Wave (Deep Navy Blue) */}
        <path
          d="M 68 140 C 52 135 44 118 48 98 C 52 78 68 62 82 45 C 92 32 98 22 96 15 C 94 8 85 10 78 18 C 65 32 50 56 46 80 C 42 104 50 126 68 140 Z"
          fill="url(#blueGradient)"
          opacity="0.85"
        />

        {/* Main Central Swirl Ribbon 1 (Rich Vibrant Royal Blue with Gloss) */}
        <path
          d="M 62 136 C 48 126 42 106 48 88 C 55 68 74 52 90 34 C 98 25 102 18 100 12 C 105 16 106 24 102 34 C 92 56 70 76 65 96 C 60 114 68 128 84 135 C 76 138 68 138 62 136 Z"
          fill="url(#blueGradient)"
          filter="url(#glossShadow)"
        />

        {/* Secondary Swirl Ribbon (Bright Azure Cyan) */}
        <path
          d="M 78 135 C 64 125 60 106 66 88 C 72 70 90 54 102 38 C 108 30 110 24 108 20 C 114 28 112 38 106 50 C 94 72 76 90 74 106 C 72 120 78 128 92 132 C 87 135 82 136 78 135 Z"
          fill="#3b82f6"
          opacity="0.9"
        />

        {/* Top Pearlescent White Ribbon (Signature White Crystal Flame) */}
        <path
          d="M 88 128 C 76 120 74 102 80 86 C 88 66 106 50 116 34 C 122 24 124 18 120 12 C 124 18 124 28 118 40 C 106 62 88 80 86 98 C 84 112 90 120 102 124 C 97 127 92 129 88 128 Z"
          fill="url(#pearlWhiteGradient)"
          filter="url(#glossShadow)"
        />

        {/* Crystal Highlight Reflections */}
        <ellipse
          cx="92"
          cy="38"
          rx="6"
          ry="14"
          transform="rotate(-28 92 38)"
          fill="#ffffff"
          opacity="0.8"
        />
        <ellipse
          cx="68"
          cy="85"
          rx="4"
          ry="12"
          transform="rotate(-20 68 85)"
          fill="url(#cyanAccent)"
          opacity="0.9"
        />
        <circle cx="86" cy="18" r="3" fill="#ffffff" opacity="0.9" />
      </svg>
    </div>
  );
};
