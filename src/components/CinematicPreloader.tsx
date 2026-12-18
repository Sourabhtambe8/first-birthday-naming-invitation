import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageProvider';

interface CinematicPreloaderProps {
  onComplete: () => void;
}

export const CinematicPreloader: React.FC<CinematicPreloaderProps> = ({ onComplete }) => {
  const { t } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const durationMs = prefersReduced ? 220 : 1050;
    const timer = window.setTimeout(onComplete, durationMs);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  // Deterministic, GPU-light golden shimmer motes
  const goldenMotes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${10 + ((i * 37) % 80)}%`,
        top: `${12 + ((i * 53) % 76)}%`,
        size: 2.5 + (i % 4) * 1.4,
        delay: (i % 6) * 0.08,
      })),
    []
  );

  return (
    <motion.div
      data-preloader="active"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#1554B8_0%,#0B2E6B_52%,#041230_100%)] text-white select-none"
    >
      {/* Volumetric Soft Golden Light Rays Behind Lotus */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72, rotate: -14 }}
        animate={{ opacity: [0, 0.75, 0.6], scale: [0.72, 1.08, 1], rotate: 12 }}
        transition={{ duration: 1.35, ease: 'easeOut' }}
        className="pointer-events-none absolute h-[440px] w-[440px] sm:h-[620px] sm:w-[620px] rounded-full opacity-60"
        style={{
          background:
            'conic-gradient(from 0deg at 50% 50%, rgba(245,227,163,0.22) 0deg, transparent 26deg, rgba(255,255,255,0.16) 45deg, transparent 72deg, rgba(212,175,55,0.22) 110deg, transparent 145deg, rgba(245,227,163,0.2) 190deg, transparent 230deg, rgba(255,255,255,0.16) 275deg, transparent 315deg, rgba(245,227,163,0.22) 360deg)',
          maskImage: 'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
          WebkitMaskImage:
            'radial-gradient(circle, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 45%, transparent 72%)',
        }}
      />

      {/* Ambient Radiant Core Halo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.9, scale: 1.15 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute h-64 w-64 sm:h-80 sm:w-80 rounded-full bg-[radial-gradient(circle,rgba(255,244,200,0.34)_0%,rgba(126,192,255,0.18)_42%,transparent_72%)] blur-xl"
      />

      {/* Tiny Golden Shimmer Particles */}
      <div className="pointer-events-none absolute inset-0">
        {goldenMotes.map((mote) => (
          <motion.span
            key={mote.id}
            initial={{ opacity: 0, scale: 0, y: 12 }}
            animate={{ opacity: [0, 0.95, 0.55], scale: [0, 1.15, 0.9], y: -14 }}
            transition={{
              duration: 1.2,
              delay: mote.delay,
              ease: 'easeOut',
            }}
            className="absolute rounded-full bg-[#FFF2B8] shadow-[0_0_10px_rgba(245,227,163,0.9)]"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
            }}
          />
        ))}
      </div>

      {/* Ornamental Golden Screen Border Self-Draw */}
      <svg
        viewBox="0 0 1000 700"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-4 sm:inset-8 h-[calc(100%-2rem)] w-[calc(100%-2rem)] sm:h-[calc(100%-4rem)] sm:w-[calc(100%-4rem)]"
        fill="none"
      >
        <motion.rect
          x="6"
          y="6"
          width="988"
          height="688"
          rx="28"
          stroke="url(#preloaderGoldFrame)"
          strokeWidth="1.6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.72 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.rect
          x="16"
          y="16"
          width="968"
          height="668"
          rx="22"
          stroke="#F5E3A3"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          strokeDasharray="6 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.25, delay: 0.12, ease: 'easeInOut' }}
        />
        <defs>
          <linearGradient id="preloaderGoldFrame" x1="0" y1="0" x2="1000" y2="700" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFF2B8" />
            <stop offset="0.5" stopColor="#D4AF37" />
            <stop offset="1" stopColor="#7EC0FF" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center Blooming Golden Lotus & ॥ जय भीम ॥ Reveal */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="relative flex h-28 w-36 sm:h-32 sm:w-44 items-center justify-center">
          <svg viewBox="0 0 180 120" fill="none" className="h-full w-full drop-shadow-[0_0_24px_rgba(245,227,163,0.55)]">
            <defs>
              <linearGradient id="bloomPetalCenter" x1="90" y1="12" x2="90" y2="96" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFBE0" />
                <stop offset="0.5" stopColor="#F5E3A3" />
                <stop offset="1" stopColor="#C99722" />
              </linearGradient>
              <linearGradient id="bloomPetalSide" x1="30" y1="30" x2="150" y2="96" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFF3C4" />
                <stop offset="1" stopColor="#B8891D" />
              </linearGradient>
            </defs>

            {/* Outer Wide Petals */}
            <motion.path
              d="M90 92C58 88 30 72 16 48C42 52 68 68 90 92Z"
              fill="url(#bloomPetalSide)"
              fillOpacity="0.88"
              style={{ originX: '90px', originY: '92px' }}
              initial={{ scale: 0.2, rotate: 24, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M90 92C122 88 150 72 164 48C138 52 112 68 90 92Z"
              fill="url(#bloomPetalSide)"
              fillOpacity="0.88"
              style={{ originX: '90px', originY: '92px' }}
              initial={{ scale: 0.2, rotate: -24, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Mid Petals */}
            <motion.path
              d="M90 92C64 78 46 54 42 26C64 36 80 60 90 92Z"
              fill="url(#bloomPetalSide)"
              style={{ originX: '90px', originY: '92px' }}
              initial={{ scale: 0.2, rotate: 16, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M90 92C116 78 134 54 138 26C116 36 100 60 90 92Z"
              fill="url(#bloomPetalSide)"
              style={{ originX: '90px', originY: '92px' }}
              initial={{ scale: 0.2, rotate: -16, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Center Crown Petal */}
            <motion.path
              d="M90 12C76 38 72 64 90 92C108 64 104 38 90 12Z"
              fill="url(#bloomPetalCenter)"
              style={{ originX: '90px', originY: '92px' }}
              initial={{ scaleY: 0.15, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Luminous Waterline & Jewel Center */}
            <motion.path
              d="M46 100H134"
              stroke="#F5E3A3"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            />
            <motion.circle
              cx="90"
              cy="108"
              r="3"
              fill="#FFF9E6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, delay: 0.45 }}
            />
          </svg>
        </div>

        {/* Stately Greeting Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 14, letterSpacing: '0.25em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.08em' }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 font-mr-serif text-2xl sm:text-4xl font-bold text-[#FFF7D6] drop-shadow-[0_2px_18px_rgba(245,227,163,0.45)]"
        >
          {t.curtain.greeting}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.88, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48, ease: 'easeOut' }}
          className="mt-2 font-en-editorial italic text-sm sm:text-base tracking-wide text-[#CFE6FF]"
        >
          {t.curtain.loading}
        </motion.p>

        {/* Subtle Allow-Instant-Skip Button (never blocks access to the invitation) */}
        <motion.button
          type="button"
          onClick={onComplete}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          whileHover={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 cursor-pointer rounded-full border border-[#F5E3A3]/40 bg-white/10 px-4 py-1 font-en-display text-[10px] uppercase tracking-[0.2em] text-[#FFF3C4] backdrop-blur-sm transition hover:bg-white/20"
        >
          Enter
        </motion.button>
      </div>
    </motion.div>
  );
};
