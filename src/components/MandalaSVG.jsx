import React from 'react';

export default function MandalaSVG({ className = '' }) {
  const petals = Array.from({ length: 24 }, (_, i) => i * 15);
  const innerPetals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="192" stroke="#E5B84B" strokeWidth="1.5" strokeDasharray="6 6" />
      <circle cx="200" cy="200" r="176" stroke="#E5B84B" strokeWidth="1" />
      <circle cx="200" cy="200" r="142" stroke="#FBD9B4" strokeWidth="1.2" strokeDasharray="3 5" />
      <circle cx="200" cy="200" r="95" stroke="#E5B84B" strokeWidth="1.5" />
      <circle cx="200" cy="200" r="52" stroke="#E5B84B" strokeWidth="1.5" />

      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 12 C210 35, 210 50, 200 62 C190 50, 190 35, 200 12 Z"
            stroke="#E5B84B"
            strokeWidth="1.1"
            fill="rgba(229, 184, 75, 0.08)"
          />
          <circle cx="200" cy="24" r="2.2" fill="#FFF0C2" />
          <path
            d="M200 62 L207 95 L200 108 L193 95 Z"
            stroke="#FBD9B4"
            strokeWidth="0.9"
          />
        </g>
      ))}

      {innerPetals.map((angle) => (
        <g key={`in-${angle}`} transform={`rotate(${angle} 200 200)`}>
          <path
            d="M200 105 C216 125, 216 140, 200 150 C184 140, 184 125, 200 105 Z"
            stroke="#E5B84B"
            strokeWidth="1.3"
            fill="rgba(229, 184, 75, 0.14)"
          />
          <circle cx="200" cy="128" r="3" fill="#E5B84B" />
        </g>
      ))}
    </svg>
  );
}
