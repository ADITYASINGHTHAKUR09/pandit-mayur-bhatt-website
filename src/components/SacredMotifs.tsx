import React from 'react';

export const OmSymbol: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <text
      x="32"
      y="46"
      textAnchor="middle"
      fontSize="44"
      fontFamily="'Noto Serif Devanagari', Georgia, serif"
      fill="currentColor"
    >
      ॐ
    </text>
  </svg>
);

export const LotusDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`ornamental-divider ${className}`} aria-hidden="true">
    <svg
      width="32"
      height="20"
      viewBox="0 0 32 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-gold shrink-0"
    >
      <path
        d="M16 2C14.2 5.4 13.5 9.3 16 14C18.5 9.3 17.8 5.4 16 2Z"
        fill="#E99528"
        fillOpacity="0.85"
      />
      <path
        d="M16 14C12.8 11.4 10.6 7.8 9.2 4.6C7.8 8.3 8.8 12.6 13.6 15.2L16 14Z"
        fill="#C6A15B"
        fillOpacity="0.85"
      />
      <path
        d="M16 14C19.2 11.4 21.4 7.8 22.8 4.6C24.2 8.3 23.2 12.6 18.4 15.2L16 14Z"
        fill="#C6A15B"
        fillOpacity="0.85"
      />
      <path
        d="M16 15.5C11.2 15.2 6.8 12.8 4.2 9.8C5.1 13.8 8.8 16.9 14.5 17.6L16 15.5Z"
        fill="#7A263A"
        fillOpacity="0.6"
      />
      <path
        d="M16 15.5C20.8 15.2 25.2 12.8 27.8 9.8C26.9 13.8 23.2 16.9 17.5 17.6L16 15.5Z"
        fill="#7A263A"
        fillOpacity="0.6"
      />
      <circle cx="16" cy="17.5" r="1.4" fill="#C6A15B" />
    </svg>
  </div>
);

export const SubtleMandalaWatermark: React.FC<{ className?: string }> = ({
  className = 'w-96 h-96 opacity-[0.06]',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="120" cy="120" r="112" stroke="#C6A15B" strokeWidth="1" />
    <circle cx="120" cy="120" r="96" stroke="#C6A15B" strokeWidth="0.75" strokeDasharray="4 4" />
    <circle cx="120" cy="120" r="72" stroke="#7A263A" strokeWidth="0.75" />
    <circle cx="120" cy="120" r="44" stroke="#E99528" strokeWidth="0.8" />
    <circle cx="120" cy="120" r="18" stroke="#C6A15B" strokeWidth="0.8" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 120 + Math.cos(angle) * 44;
      const y1 = 120 + Math.sin(angle) * 44;
      const x2 = 120 + Math.cos(angle) * 96;
      const y2 = 120 + Math.sin(angle) * 96;
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C6A15B" strokeWidth="0.6" />
          <ellipse
            cx={120 + Math.cos(angle) * 70}
            cy={120 + Math.sin(angle) * 70}
            rx="16"
            ry="6"
            transform={`rotate(${i * 30} ${120 + Math.cos(angle) * 70} ${120 + Math.sin(angle) * 70})`}
            stroke="#C6A15B"
            strokeWidth="0.7"
          />
          <circle
            cx={120 + Math.cos(angle) * 104}
            cy={120 + Math.sin(angle) * 104}
            r="2.5"
            fill="#E99528"
          />
        </g>
      );
    })}
  </svg>
);

export const DiyaIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3C10.2 5.6 9.5 7.4 10.2 9.1C10.6 10.1 11.3 10.5 12 10.5C12.7 10.5 13.4 10.1 13.8 9.1C14.5 7.4 13.8 5.6 12 3Z"
      fill="#E99528"
    />
    <path
      d="M3.5 12.5C3.5 16.4 7.3 19.5 12 19.5C16.7 19.5 20.5 16.4 20.5 12.5C17.8 13.6 15 14.1 12 14.1C9 14.1 6.2 13.6 3.5 12.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="#C6A15B"
      fillOpacity="0.22"
    />
    <path d="M8.5 21H15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
