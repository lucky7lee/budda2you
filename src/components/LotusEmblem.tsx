import React from 'react';

interface LotusEmblemProps {
  size?: number;
  className?: string;
}

export const LotusEmblem: React.FC<LotusEmblemProps> = ({ size = 22, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M11 43 C17 37 26 39 31 45 C23 48 15 47 11 43 Z"
      fill="#2d6a5b"
      opacity="0.88"
    />
    <path
      d="M53 43 C47 37 38 39 33 45 C41 48 49 47 53 43 Z"
      fill="#2d6a5b"
      opacity="0.88"
    />
    <path
      d="M32 45 C21 42 14 33 16 21 C24 25 29 33 32 45 Z"
      fill="#c96f5b"
      opacity="0.82"
    />
    <path
      d="M32 45 C43 42 50 33 48 21 C40 25 35 33 32 45 Z"
      fill="#c96f5b"
      opacity="0.82"
    />
    <path
      d="M32 46 C25 39 22 28 25 16 C30 22 32 34 32 46 Z"
      fill="#c9963b"
      opacity="0.9"
    />
    <path
      d="M32 46 C39 39 42 28 39 16 C34 22 32 34 32 46 Z"
      fill="#c9963b"
      opacity="0.9"
    />
    <path
      d="M32 10 C38 20 38 35 32 46 C26 35 26 20 32 10 Z"
      fill="#fffaf0"
      stroke="#b58126"
      strokeWidth="2.2"
    />
    <circle cx="32" cy="29" r="2.8" fill="#b58126" />
  </svg>
);
