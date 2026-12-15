import React from 'react';

export const GoldenLotusDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span
      className={`h-[1.5px] w-12 sm:w-24 ${
        light
          ? 'bg-gradient-to-r from-transparent via-white/80 to-white'
          : 'bg-gradient-to-r from-transparent via-[#2568CC]/60 to-[#0F3D8A]'
      }`}
    />
    <svg width="36" height="24" viewBox="0 0 36 24" fill="none" className="shrink-0 drop-shadow-sm">
      <path
        d="M18 2C15.8 7 14.5 11.2 18 17C21.5 11.2 20.2 7 18 2Z"
        fill={light ? '#FFFFFF' : 'url(#lotusRoyal)'}
      />
      <path
        d="M18 17C13 14.5 10.2 10.5 9.5 5.8C13.2 7.5 16 11.4 18 17Z"
        fill={light ? 'rgba(255,255,255,0.85)' : 'url(#lotusRoyalSoft)'}
      />
      <path
        d="M18 17C23 14.5 25.8 10.5 26.5 5.8C22.8 7.5 20 11.4 18 17Z"
        fill={light ? 'rgba(255,255,255,0.85)' : 'url(#lotusRoyalSoft)'}
      />
      <path
        d="M18 17C11.5 16.5 7 14 4.5 10.2C8.8 10.8 13.6 13.2 18 17Z"
        fill={light ? 'rgba(220,235,255,0.75)' : '#5B97F2'}
        fillOpacity="0.82"
      />
      <path
        d="M18 17C24.5 16.5 29 14 31.5 10.2C27.2 10.8 22.4 13.2 18 17Z"
        fill={light ? 'rgba(220,235,255,0.75)' : '#5B97F2'}
        fillOpacity="0.82"
      />
      <circle cx="18" cy="20.5" r="1.8" fill={light ? '#FFFFFF' : '#0F3D8A'} />
      <defs>
        <linearGradient id="lotusRoyal" x1="18" y1="2" x2="18" y2="17" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5B97F2" />
          <stop offset="0.55" stopColor="#1752B5" />
          <stop offset="1" stopColor="#082356" />
        </linearGradient>
        <linearGradient id="lotusRoyalSoft" x1="9" y1="5" x2="26" y2="17" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8DB8F8" />
          <stop offset="1" stopColor="#0F3D8A" />
        </linearGradient>
      </defs>
    </svg>
    <span
      className={`h-[1.5px] w-12 sm:w-24 ${
        light
          ? 'bg-gradient-to-l from-transparent via-white/80 to-white'
          : 'bg-gradient-to-l from-transparent via-[#2568CC]/60 to-[#0F3D8A]'
      }`}
    />
  </div>
);

export const WhiteBlueFloralCluster: React.FC<{
  className?: string;
  flip?: boolean;
}> = ({ className = '', flip = false }) => (
  <svg
    viewBox="0 0 180 140"
    fill="none"
    aria-hidden="true"
    className={`${flip ? '-scale-x-100' : ''} ${className}`}
  >
    {/* Deep Sapphire Botanical Leaves */}
    <path d="M25 110C15 84 22 52 46 38C45 64 42 88 25 110Z" fill="#1752B5" fillOpacity="0.32" />
    <path d="M55 118C68 92 98 84 128 96C106 112 80 118 55 118Z" fill="#0F3D8A" fillOpacity="0.36" />
    <path d="M40 94C35 66 56 36 86 24C80 54 64 78 40 94Z" fill="#2568CC" fillOpacity="0.28" />

    {/* Royal Blue Blossoms */}
    <g transform="translate(115, 78)">
      <ellipse cx="0" cy="-16" rx="8" ry="15" fill="#1752B5" />
      <ellipse cx="15" cy="-5" rx="8" ry="15" transform="rotate(72 15 -5)" fill="#0F3D8A" />
      <ellipse cx="9" cy="13" rx="8" ry="15" transform="rotate(144 9 13)" fill="#2568CC" />
      <ellipse cx="-9" cy="13" rx="8" ry="15" transform="rotate(216 -9 13)" fill="#0F3D8A" />
      <ellipse cx="-15" cy="-5" rx="8" ry="15" transform="rotate(288 -15 -5)" fill="#3A7CE0" />
      <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
      <circle cx="0" cy="0" r="2.6" fill="#082356" />
    </g>

    <g transform="translate(48, 48) scale(0.75)">
      <ellipse cx="0" cy="-16" rx="8" ry="15" fill="#2568CC" />
      <ellipse cx="15" cy="-5" rx="8" ry="15" transform="rotate(72 15 -5)" fill="#082356" />
      <ellipse cx="9" cy="13" rx="8" ry="15" transform="rotate(144 9 13)" fill="#3A7CE0" />
      <ellipse cx="-9" cy="13" rx="8" ry="15" transform="rotate(216 -9 13)" fill="#0F3D8A" />
      <ellipse cx="-15" cy="-5" rx="8" ry="15" transform="rotate(288 -15 -5)" fill="#5B97F2" />
      <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
    </g>

    {/* Pure Pearl White Lily */}
    <g transform="translate(76, 84)">
      <path d="M0 0C-10 -22 -4 -38 0 -42C4 -38 10 -22 0 0Z" fill="#FFFFFF" stroke="#BDD6FF" strokeWidth="1" />
      <path d="M0 0C18 -14 34 -12 38 -8C34 -2 20 6 0 0Z" fill="#F7FAFF" stroke="#BDD6FF" strokeWidth="1" />
      <path d="M0 0C16 14 20 30 16 34C10 32 -2 20 0 0Z" fill="#FFFFFF" stroke="#BDD6FF" strokeWidth="1" />
      <path d="M0 0C-16 14 -22 28 -18 32C-12 32 0 20 0 0Z" fill="#F2F7FF" stroke="#BDD6FF" strokeWidth="1" />
      <path d="M0 0C-22 -8 -36 -4 -38 2C-32 8 -18 10 0 0Z" fill="#FFFFFF" stroke="#BDD6FF" strokeWidth="1" />
      <circle cx="0" cy="0" r="6.5" fill="#DCEBFF" />
      <circle cx="0" cy="0" r="3.2" fill="#0F3D8A" />
    </g>

    {/* Pearl & Sapphire Buds */}
    <circle cx="144" cy="54" r="4.5" fill="#2568CC" />
    <circle cx="152" cy="64" r="3" fill="#FFFFFF" stroke="#0F3D8A" strokeWidth="0.8" />
    <circle cx="24" cy="68" r="3.5" fill="#5B97F2" />
  </svg>
);

export const GoldCornerFiligree: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => (
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
    <path
      d="M8 112V36C8 20.536 20.536 8 36 8H112"
      stroke={light ? 'rgba(255,255,255,0.72)' : 'url(#cornerRoyal)'}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M18 92V40C18 27.85 27.85 18 40 18H92"
      stroke={light ? 'rgba(220,235,255,0.55)' : 'url(#cornerRoyal)'}
      strokeWidth="1"
      strokeDasharray="4 4"
      strokeOpacity="0.85"
    />
    <path
      d="M14 26C20 18 30 14 40 14C28 20 20 28 14 40V26Z"
      fill={light ? '#FFFFFF' : '#2568CC'}
      fillOpacity="0.45"
    />
    <circle cx="14" cy="14" r="3.5" fill={light ? '#FFFFFF' : '#0F3D8A'} />
    <defs>
      <linearGradient id="cornerRoyal" x1="8" y1="8" x2="112" y2="112" gradientUnits="userSpaceOnUse">
        <stop stopColor="#5B97F2" />
        <stop offset="0.5" stopColor="#0F3D8A" />
        <stop offset="1" stopColor="#082356" />
      </linearGradient>
    </defs>
  </svg>
);

export const DharmaWheelWatermark: React.FC<{ className?: string }> = ({ className = '' }) => {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true" className={className}>
      <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="4" />
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="100" cy="100" r="8" fill="currentColor" />
      {spokes.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 100 100)`}>
          <line x1="100" y1="22" x2="100" y2="78" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="100" cy="83" r="2" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
};

export const SoftCloudLayer: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1440 320" fill="none" className="w-full h-auto opacity-85">
      <path
        d="M0 240C120 190 210 195 300 220C365 155 495 145 585 198C675 130 820 135 900 205C990 155 1135 160 1220 215C1305 180 1385 185 1440 225V320H0V240Z"
        fill="url(#cloudGrad)"
      />
      <defs>
        <linearGradient id="cloudGrad" x1="720" y1="130" x2="720" y2="320" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#EEF5FF" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);
