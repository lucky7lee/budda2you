import React from 'react';

interface LotusEmblemProps {
  size?: number;
  className?: string;
}

export const LotusEmblem: React.FC<LotusEmblemProps> = ({ size = 24, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="28" fill="#1a3d33" stroke="#e09b32" strokeWidth="2.2" />
    <path
      d="M32 45 C21 42 15 33 17 22 C24 26 29 34 32 45 Z"
      fill="#d87555"
      opacity="0.92"
    />
    <path
      d="M32 45 C43 42 49 33 47 22 C40 26 35 34 32 45 Z"
      fill="#d87555"
      opacity="0.92"
    />
    <path
      d="M32 46 C25 39 23 28 26 16 C30 22 32 34 32 46 Z"
      fill="#ebb14d"
    />
    <path
      d="M32 46 C39 39 41 28 38 16 C34 22 32 34 32 46 Z"
      fill="#ebb14d"
    />
    <path
      d="M32 11 C38 21 38 35 32 46 C26 35 26 21 32 11 Z"
      fill="#fffdf7"
      stroke="#e09b32"
      strokeWidth="1.8"
    />
    <circle cx="32" cy="29" r="2.6" fill="#d4821a" />
  </svg>
);
