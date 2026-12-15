import React from 'react';
import { motion } from 'framer-motion';

import { useLanguage } from '../i18n/LanguageProvider';

/**
 * Realistic Swiss-inspired Royal Blue & Pearl White wristwatch illustration.
 * Hour and minute hands point to 6:00 (matching 6 PM celebration start) with a live sweeping second hand.
 */
export const LuxuryWatch: React.FC = () => {
  const { language } = useLanguage();
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="relative mx-auto mt-3 flex items-center justify-center select-none" aria-hidden="true">
      {/* Soft ambient watch shadow */}
      <div className="relative flex items-center justify-center drop-shadow-[0_18px_28px_rgba(15,64,148,0.22)]">
        <svg viewBox="0 0 220 260" className="h-48 w-44 sm:h-52 sm:w-48 overflow-visible">
          <defs>
            {/* Royal Blue Stitched Leather Strap */}
            <linearGradient id="strapBlue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0C357D" />
              <stop offset="25%" stopColor="#1B61CC" />
              <stop offset="50%" stopColor="#2773E6" />
              <stop offset="75%" stopColor="#1B61CC" />
              <stop offset="100%" stopColor="#0C357D" />
            </linearGradient>

            {/* Polished Steel / Silver-Ice Case & Bezel */}
            <linearGradient id="caseMetal" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="28%" stopColor="#DCEBFF" />
              <stop offset="52%" stopColor="#94BDF2" />
              <stop offset="78%" stopColor="#F5FAFF" />
              <stop offset="100%" stopColor="#6D9EE3" />
            </linearGradient>

            {/* Royal Blue Inner Bezel Ring */}
            <linearGradient id="royalBezel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B89F5" />
              <stop offset="50%" stopColor="#1554B8" />
              <stop offset="100%" stopColor="#0B337A" />
            </linearGradient>

            {/* Pearl White Sunray Dial */}
            <radialGradient id="pearlDial" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="68%" stopColor="#F4F9FF" />
              <stop offset="92%" stopColor="#DCEBFF" />
              <stop offset="100%" stopColor="#B8D6FA" />
            </radialGradient>

            {/* Sapphire Crystal Glass Glare */}
            <linearGradient id="glassGlare" x1="0.1" y1="0.05" x2="0.85" y2="0.85">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
              <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.14" />
              <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            {/* Crown Metallic Shading */}
            <linearGradient id="crownGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="35%" stopColor="#94BDF2" />
              <stop offset="70%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#5D8ED4" />
            </linearGradient>
          </defs>

          {/* Top & Bottom Leather Strap */}
          <path d="M74 4 H146 L152 46 H68 Z" fill="url(#strapBlue)" />
          <path d="M68 214 H152 L146 256 H74 Z" fill="url(#strapBlue)" />
          {/* White Strap Stitching */}
          <line x1="78" y1="10" x2="74" y2="42" stroke="#DCEBFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.85" />
          <line x1="142" y1="10" x2="146" y2="42" stroke="#DCEBFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.85" />
          <line x1="74" y1="218" x2="78" y2="250" stroke="#DCEBFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.85" />
          <line x1="146" y1="218" x2="142" y2="250" stroke="#DCEBFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.85" />

          {/* Top & Bottom Metallic Lugs */}
          <path d="M63 40 C65 32, 72 30, 77 32 L82 54 L60 66 Z" fill="url(#caseMetal)" stroke="#6D9EE3" strokeWidth="0.8" />
          <path d="M157 40 C155 32, 148 30, 143 32 L138 54 L160 66 Z" fill="url(#caseMetal)" stroke="#6D9EE3" strokeWidth="0.8" />
          <path d="M63 220 C65 228, 72 230, 77 228 L82 206 L60 194 Z" fill="url(#caseMetal)" stroke="#6D9EE3" strokeWidth="0.8" />
          <path d="M157 220 C155 228, 148 230, 143 228 L138 206 L160 194 Z" fill="url(#caseMetal)" stroke="#6D9EE3" strokeWidth="0.8" />

          {/* Knurled Winding Crown at 3 o'clock */}
          <rect x="191" y="117" width="12" height="26" rx="3" fill="url(#crownGrad)" stroke="#1554B8" strokeWidth="0.9" />
          <line x1="192" y1="122" x2="202" y2="122" stroke="#1554B8" strokeWidth="0.8" opacity="0.6" />
          <line x1="192" y1="126" x2="202" y2="126" stroke="#1554B8" strokeWidth="0.8" opacity="0.6" />
          <line x1="192" y1="130" x2="202" y2="130" stroke="#1554B8" strokeWidth="0.8" opacity="0.6" />
          <line x1="192" y1="134" x2="202" y2="134" stroke="#1554B8" strokeWidth="0.8" opacity="0.6" />
          <line x1="192" y1="138" x2="202" y2="138" stroke="#1554B8" strokeWidth="0.8" opacity="0.6" />

          {/* Outer Polished Steel Case */}
          <circle cx="110" cy="130" r="84" fill="url(#caseMetal)" stroke="#5C8FD8" strokeWidth="1.2" />
          {/* Royal Blue Tachymeter / Bezel Ring */}
          <circle cx="110" cy="130" r="78" fill="url(#royalBezel)" stroke="#FFFFFF" strokeWidth="1.4" />
          {/* Thin Metallic Inner Chapter Bezel */}
          <circle cx="110" cy="130" r="71.5" fill="url(#caseMetal)" />

          {/* Recessed Pearl White Sunray Dial */}
          <circle cx="110" cy="130" r="69" fill="url(#pearlDial)" stroke="#0F4094" strokeWidth="0.7" />
          {/* Subtle Inner Dial Track Circle */}
          <circle cx="110" cy="130" r="59" fill="none" stroke="#9CC6FA" strokeWidth="0.7" />

          {/* 60-Minute Precision Ticks & Applied Baton Markers */}
          {minuteTicks.map((tick) => {
            const deg = tick * 6;
            const isHour = tick % 5 === 0;
            const isCardinal = tick % 15 === 0;

            if (isHour && !isCardinal) {
              return (
                <g key={tick} transform={`rotate(${deg} 110 130)`}>
                  <rect
                    x="108.4"
                    y="64"
                    width="3.2"
                    height="9.5"
                    rx="1.2"
                    fill="#1554B8"
                    stroke="#FFFFFF"
                    strokeWidth="0.5"
                  />
                </g>
              );
            }

            if (isCardinal) {
              return (
                <g key={tick} transform={`rotate(${deg} 110 130)`}>
                  <rect x="108.2" y="63" width="3.6" height="6" rx="1" fill="#0F4094" />
                </g>
              );
            }

            return (
              <line
                key={tick}
                x1="110"
                y1="63.5"
                x2="110"
                y2="66.5"
                stroke="#1E6AE0"
                strokeWidth="0.85"
                opacity="0.6"
                transform={`rotate(${deg} 110 130)`}
              />
            );
          })}

          {/* Crisp Watch Numerals 12, 3, 6, 9 */}
          <text
            x="110"
            y="84"
            textAnchor="middle"
            fill="#0F4094"
            fontSize="12"
            fontWeight="700"
            className="font-en-display"
          >
            12
          </text>
          <text
            x="160"
            y="134"
            textAnchor="middle"
            fill="#0F4094"
            fontSize="12"
            fontWeight="700"
            className="font-en-display"
          >
            3
          </text>
          <text
            x="110"
            y="186"
            textAnchor="middle"
            fill="#0F4094"
            fontSize="12"
            fontWeight="700"
            className="font-en-display"
          >
            6
          </text>
          <text
            x="60"
            y="134"
            textAnchor="middle"
            fill="#0F4094"
            fontSize="12"
            fontWeight="700"
            className="font-en-display"
          >
            9
          </text>

          {/* Watchmaker Dial Inscription & Date Window */}
          <text
            x="110"
            y="104"
            textAnchor="middle"
            fill="#1554B8"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing={language === 'mr' ? '0.4' : '1.3'}
            className={language === 'mr' ? 'font-mr-sans' : 'font-en-display'}
          >
            {language === 'mr' ? 'शुभ • मुहूर्त' : 'SHUBH • MUHURT'}
          </text>
          <rect x="132" y="124" width="16" height="12" rx="2" fill="#FFFFFF" stroke="#1554B8" strokeWidth="0.9" />
          <text
            x="140"
            y="132.4"
            textAnchor="middle"
            fill="#0F4094"
            fontSize="7.2"
            fontWeight="700"
            className="font-sans"
          >
            22
          </text>
          <text
            x="110"
            y="158"
            textAnchor="middle"
            fill="#1E6AE0"
            fontSize="5"
            fontWeight="600"
            letterSpacing={language === 'mr' ? '0.2' : '1'}
            className={language === 'mr' ? 'font-mr-sans' : 'font-en-display'}
          >
            {language === 'mr' ? 'सायं. ६ ते १०' : '6 PM – 10 PM'}
          </text>

          {/* Realistic Faceted Hour Hand pointing cleanly to 6:00 */}
          <g>
            <polygon points="110,126 106.8,133 110,169 113.2,133" fill="#0B337A" />
            <polygon points="110,126 106.8,133 110,169" fill="#1E6AE0" />
            <line x1="110" y1="136" x2="110" y2="159" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          </g>

          {/* Realistic Faceted Minute Hand pointing cleanly to 12:00 */}
          <g>
            <polygon points="110,77 107.6,127 110,136 112.4,127" fill="#0F4094" />
            <polygon points="110,77 107.6,127 110,136" fill="#3B89F5" />
            <line x1="110" y1="88" x2="110" y2="122" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
          </g>

          {/* Live Sweeping Second Hand with Counterweight Tail */}
          <motion.g
            style={{ originX: '110px', originY: '130px' }}
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
          >
            <line x1="110" y1="147" x2="110" y2="71" stroke="#1E6AE0" strokeWidth="1.25" strokeLinecap="round" />
            <circle cx="110" cy="147" r="2.4" fill="#FFFFFF" stroke="#1554B8" strokeWidth="1.1" />
          </motion.g>

          {/* Center Pinion Cap */}
          <circle cx="110" cy="130" r="4.5" fill="url(#caseMetal)" stroke="#0F4094" strokeWidth="1" />
          <circle cx="110" cy="130" r="1.8" fill="#1554B8" />

          {/* Sapphire Glass Reflection Overlay */}
          <circle cx="110" cy="130" r="69" fill="url(#glassGlare)" className="pointer-events-none" />
        </svg>
      </div>
    </div>
  );
};
