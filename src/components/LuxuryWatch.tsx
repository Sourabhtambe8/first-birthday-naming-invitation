import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageProvider';

/**
 * Realistic Luxury Royal Blue, Pearl White & Champagne Gold Wall Clock.
 * Hands point cleanly to 6:00 (matching 6 PM celebration start) with a live sweeping golden second hand.
 */
export const LuxuryWatch: React.FC = () => {
  const { language } = useLanguage();
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i);
  const hourNumerals = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  return (
    <div className="relative mx-auto mt-3 flex items-center justify-center select-none" aria-hidden="true">
      <div className="relative flex items-center justify-center drop-shadow-[0_22px_30px_rgba(11,51,122,0.24)]">
        <svg viewBox="0 0 220 245" className="h-48 w-44 sm:h-52 sm:w-48 overflow-visible">
          <defs>
            {/* Brushed Champagne Gold Outer Wall Clock Frame */}
            <linearGradient id="wallGoldFrame" x1="0.1" y1="0" x2="0.9" y2="1">
              <stop offset="0%" stopColor="#FFF5CC" />
              <stop offset="25%" stopColor="#E5C358" />
              <stop offset="50%" stopColor="#B8891D" />
              <stop offset="76%" stopColor="#F5E3A3" />
              <stop offset="100%" stopColor="#8F6710" />
            </linearGradient>

            {/* Royal Blue Enamel Inner Rim */}
            <linearGradient id="wallRoyalRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B89F5" />
              <stop offset="48%" stopColor="#1554B8" />
              <stop offset="100%" stopColor="#0A2E70" />
            </linearGradient>

            {/* Recessed Pearl White Enamel Dial with Inner Bezel Shadow */}
            <radialGradient id="wallDial" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#F5F9FF" />
              <stop offset="91%" stopColor="#E1EEFF" />
              <stop offset="100%" stopColor="#B9D4FA" />
            </radialGradient>

            {/* Curved Glass Reflection */}
            <linearGradient id="wallGlassGlare" x1="0.1" y1="0.05" x2="0.82" y2="0.82">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.54" />
              <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.12" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Wall Mount Pin & Hanging Brass Ring at 12 o'clock */}
          <circle cx="110" cy="10" r="3.5" fill="#9C7316" />
          <path
            d="M110 10 L98 28 M110 10 L122 28"
            stroke="#C89D2B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle
            cx="110"
            cy="30"
            r="9"
            fill="none"
            stroke="url(#wallGoldFrame)"
            strokeWidth="4"
          />

          {/* Subtle Cast Shadow on the Wall Behind Clock */}
          <circle cx="112" cy="140" r="93" fill="#0A2E70" fillOpacity="0.09" />

          {/* Outer Brushed Gold Wall Clock Bezel */}
          <circle cx="110" cy="134" r="93" fill="url(#wallGoldFrame)" stroke="#8F6710" strokeWidth="1" />
          {/* Royal Blue Enamel Ring */}
          <circle cx="110" cy="134" r="85" fill="url(#wallRoyalRim)" stroke="#FFF5CC" strokeWidth="1.2" />
          {/* Inner Thin Gold Ring */}
          <circle cx="110" cy="134" r="78" fill="url(#wallGoldFrame)" />

          {/* Recessed Pearl White Dial */}
          <circle cx="110" cy="134" r="75.5" fill="url(#wallDial)" stroke="#0F4094" strokeWidth="0.6" />
          {/* Classic Railroad Minute Track */}
          <circle cx="110" cy="134" r="69" fill="none" stroke="#1554B8" strokeWidth="0.7" strokeOpacity="0.45" />
          <circle cx="110" cy="134" r="64" fill="none" stroke="#D4AF37" strokeWidth="0.7" strokeOpacity="0.55" />

          {/* 60-Minute Precision Ticks */}
          {minuteTicks.map((tick) => {
            const deg = tick * 6;
            const isHour = tick % 5 === 0;
            return (
              <line
                key={tick}
                x1="110"
                y1={isHour ? '64' : '65.5'}
                x2="110"
                y2="69"
                stroke={isHour ? '#0F4094' : '#1E6AE0'}
                strokeWidth={isHour ? '2' : '0.85'}
                opacity={isHour ? '0.95' : '0.55'}
                transform={`rotate(${deg} 110 134)`}
              />
            );
          })}

          {/* Full 1–12 Wall Clock Numerals */}
          {hourNumerals.map((num, idx) => {
            const angleRad = ((idx * 30 - 90) * Math.PI) / 180;
            const r = 53;
            const x = 110 + r * Math.cos(angleRad);
            const y = 134 + r * Math.sin(angleRad) + 4;
            const isMajor = num % 3 === 0;
            return (
              <text
                key={num}
                x={x}
                y={y}
                textAnchor="middle"
                fill={num === 6 ? '#1554B8' : '#0F4094'}
                fontSize={isMajor ? '12.5' : '10'}
                fontWeight={isMajor ? '700' : '600'}
                className="font-en-display"
              >
                {num}
              </text>
            );
          })}

          {/* Dial Inscription */}
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="#9C7316"
            fontSize="5.4"
            fontWeight="700"
            letterSpacing={language === 'mr' ? '0.4' : '1.2'}
            className={language === 'mr' ? 'font-mr-sans' : 'font-en-display'}
          >
            {language === 'mr' ? 'शुभ • मुहूर्त' : 'SHUBH • MUHURT'}
          </text>
          <text
            x="110"
            y="164"
            textAnchor="middle"
            fill="#1554B8"
            fontSize="5.2"
            fontWeight="700"
            letterSpacing={language === 'mr' ? '0.2' : '0.9'}
            className={language === 'mr' ? 'font-mr-sans' : 'font-en-display'}
          >
            {language === 'mr' ? 'सायं. ६ ते १०' : '6 PM – 10 PM'}
          </text>

          {/* Ornate Spade Hour Hand pointing cleanly to 6:00 */}
          <g>
            <path
              d="M110 128 L107.2 136 L108.5 162 L106.5 167 L110 175 L113.5 167 L111.5 162 L112.8 136 Z"
              fill="#0A2E70"
            />
            <circle cx="110" cy="166" r="1.4" fill="#F5E3A3" />
          </g>

          {/* Ornate Spade Minute Hand pointing cleanly to 12:00 */}
          <g>
            <path
              d="M110 80 L107.6 92 L108.8 97 L107.8 134 L110 139 L112.2 134 L111.2 97 L112.4 92 Z"
              fill="#1554B8"
            />
            <circle cx="110" cy="93" r="1.3" fill="#FFFFFF" />
          </g>

          {/* Live Sweeping Golden Second Hand */}
          <motion.g
            style={{ originX: '110px', originY: '134px' }}
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
          >
            <line x1="110" y1="152" x2="110" y2="70" stroke="#C89D2B" strokeWidth="1.35" strokeLinecap="round" />
            <circle cx="110" cy="152" r="2.6" fill="#E5C358" stroke="#9C7316" strokeWidth="0.9" />
          </motion.g>

          {/* Center Golden Brass Cap */}
          <circle cx="110" cy="134" r="4.8" fill="url(#wallGoldFrame)" stroke="#0F4094" strokeWidth="0.9" />
          <circle cx="110" cy="134" r="1.8" fill="#0F4094" />

          {/* Curved Glass Reflection Overlay */}
          <circle cx="110" cy="134" r="75.5" fill="url(#wallGlassGlare)" className="pointer-events-none" />
        </svg>
      </div>
    </div>
  );
};
