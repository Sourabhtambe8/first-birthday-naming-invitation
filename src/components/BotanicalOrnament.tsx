import React from 'react';

export const ChampagneDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#D6B477]/75" />
    <svg width="24" height="18" viewBox="0 0 24 18" fill="none" className="shrink-0">
      <path
        d="M12 2C10.3 6 9.5 9.2 12 13.5C14.5 9.2 13.7 6 12 2Z"
        stroke="#D6B477"
        strokeWidth="1.2"
        fill="#FBEAF0"
      />
      <path
        d="M12 13.5C8.5 11.8 6.4 8.8 5.8 5.4C8.6 6.8 10.6 9.6 12 13.5Z"
        stroke="#D6B477"
        strokeWidth="1.1"
        fill="#FFFDF8"
      />
      <path
        d="M12 13.5C15.5 11.8 17.6 8.8 18.2 5.4C15.4 6.8 13.4 9.6 12 13.5Z"
        stroke="#D6B477"
        strokeWidth="1.1"
        fill="#FFFDF8"
      />
      <circle cx="12" cy="15.8" r="1.2" fill="#D6B477" />
    </svg>
    <span className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#D6B477]/75" />
  </div>
);

export const DelicateFloralSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <svg
    viewBox="0 0 140 110"
    fill="none"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    <path
      d="M18 92C36 74 62 56 108 32"
      stroke="#D6B477"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
    <path
      d="M44 74C38 62 42 48 54 44C54 56 50 66 44 74Z"
      fill="#F6DCE5"
      stroke="#D6B477"
      strokeWidth="0.9"
    />
    <path
      d="M72 56C78 44 92 40 102 48C92 56 82 58 72 56Z"
      fill="#FBEAF0"
      stroke="#D6B477"
      strokeWidth="0.9"
    />
    <g transform="translate(106, 30)">
      <circle cx="0" cy="-9" r="5.5" fill="#FFFDF8" stroke="#D6B477" strokeWidth="0.9" />
      <circle cx="8.5" cy="-2.5" r="5.5" fill="#FBEAF0" stroke="#D6B477" strokeWidth="0.9" />
      <circle cx="5.2" cy="7.5" r="5.5" fill="#FFFDF8" stroke="#D6B477" strokeWidth="0.9" />
      <circle cx="-5.2" cy="7.5" r="5.5" fill="#FBEAF0" stroke="#D6B477" strokeWidth="0.9" />
      <circle cx="-8.5" cy="-2.5" r="5.5" fill="#FFFDF8" stroke="#D6B477" strokeWidth="0.9" />
      <circle cx="0" cy="0" r="3" fill="#D6B477" />
    </g>
    <circle cx="28" cy="84" r="2.2" fill="#D6B477" fillOpacity="0.65" />
    <circle cx="62" cy="36" r="2" fill="#F6DCE5" stroke="#D6B477" strokeWidth="0.8" />
  </svg>
);

export const BirthdayCandleMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <path
      d="M32 10C29.5 14 29 17.5 32 20C35 17.5 34.5 14 32 10Z"
      fill="#D6B477"
      fillOpacity="0.35"
      stroke="#D6B477"
      strokeWidth="1.4"
    />
    <rect x="28" y="22" width="8" height="16" rx="2" stroke="#D6B477" strokeWidth="1.4" fill="#FFFDF8" />
    <path
      d="M14 40C14 37.8 15.8 36 18 36H46C48.2 36 50 37.8 50 40V52H14V40Z"
      fill="#FBEAF0"
      stroke="#D6B477"
      strokeWidth="1.4"
    />
    <path
      d="M14 43C18 46 22 46 26 43C30 40 34 40 38 43C42 46 46 46 50 43"
      stroke="#D6B477"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <line x1="10" y1="52" x2="54" y2="52" stroke="#D6B477" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const NamingLotusMotif: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
    <path
      d="M32 14C27.5 23 26.5 32 32 42C37.5 32 36.5 23 32 14Z"
      fill="#FBEAF0"
      stroke="#D6B477"
      strokeWidth="1.4"
    />
    <path
      d="M32 42C23.5 37.5 18 30 16.5 21.5C23.5 25 28.5 32 32 42Z"
      fill="#FFFDF8"
      stroke="#D6B477"
      strokeWidth="1.3"
    />
    <path
      d="M32 42C40.5 37.5 46 30 47.5 21.5C40.5 25 35.5 32 32 42Z"
      fill="#FFFDF8"
      stroke="#D6B477"
      strokeWidth="1.3"
    />
    <path
      d="M32 42C20 42 13 38 9 31.5C16.5 32.5 24 36 32 42Z"
      fill="#F6DCE5"
      stroke="#D6B477"
      strokeWidth="1.2"
    />
    <path
      d="M32 42C44 42 51 38 55 31.5C47.5 32.5 40 36 32 42Z"
      fill="#F6DCE5"
      stroke="#D6B477"
      strokeWidth="1.2"
    />
    <path d="M18 48H46" stroke="#D6B477" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="32" cy="53" r="2" fill="#D6B477" />
  </svg>
);
