import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider, DelicateFloralSprig } from '../components/BotanicalOrnament';

interface HeroSectionProps {
  onScrollDown: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollDown }) => {
  const { t, language } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FBEAF0] to-[#F6DCE5] px-5 pt-24 pb-14 sm:px-8 lg:px-12"
    >
      {/* Subtle radial ivory glow behind central portrait */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,253,248,0.92)_0%,rgba(251,234,240,0.45)_46%,transparent_76%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* 1. Namo Buddhay fades in smoothly */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className={`text-base sm:text-xl font-medium tracking-[0.14em] text-[#49343D] ${
              language === 'mr' ? 'font-mr' : 'font-editorial uppercase'
            }`}
          >
            {t.hero.greeting}
          </p>
          <ChampagneDivider className="mt-2.5" />
        </motion.div>

        {/* 2. Delicate floral elements + Central Baby Portrait with Mask Reveal */}
        <div className="relative mt-6 sm:mt-8 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-5 -left-10 sm:-left-16 w-24 sm:w-32"
          >
            <DelicateFloralSprig />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
            className="pointer-events-none absolute -bottom-4 -right-10 sm:-right-16 w-24 sm:w-32"
          >
            <DelicateFloralSprig flip />
          </motion.div>

          <motion.div
            initial={{ clipPath: 'inset(14% 12% 14% 12% round 160px)', opacity: 0.2, scale: 1.04 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 160px)', opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-56 w-48 sm:h-72 sm:w-60 md:h-80 md:w-64 overflow-hidden rounded-[160px] bg-[#FFFDF8] p-2 border border-[#D6B477]/45 editorial-photo-shadow"
          >
            <img
              src={INVITATION_DATA.assets.heroPortrait}
              alt={t.hero.portraitAlt}
              className="portrait-soft-feather h-full w-full rounded-[152px] object-cover object-[50%_38%]"
            />
          </motion.div>
        </div>

        {/* 3. Sequential Title Reveal: FIRST BIRTHDAY & NAMING CEREMONY */}
        <div className="mt-7 sm:mt-9 space-y-1.5 sm:space-y-2">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className={`text-[32px] sm:text-5xl lg:text-[68px] font-semibold tracking-tight text-[#49343D] leading-[1.12] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.hero.firstBirthday}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.76, ease: [0.22, 1, 0.36, 1] }}
            className={`text-xl sm:text-3xl lg:text-[40px] font-normal text-[#806D75] leading-[1.25] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial italic'
            }`}
          >
            <span className="text-[#D6B477] mr-2">{t.hero.ampersand}</span>
            {t.hero.namingCeremony}
          </motion.p>
        </div>

        {/* 4. Welcoming invitation message & Family names appear last */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.96, ease: 'easeOut' }}
          className="mt-5 max-w-xl space-y-2.5"
        >
          <p
            className={`text-sm sm:text-base lg:text-[17px] text-[#49343D]/90 leading-relaxed ${
              language === 'mr' ? 'font-mr' : 'font-body'
            }`}
          >
            {t.hero.welcomeMessage}
          </p>
          <p className="text-xs sm:text-sm font-medium tracking-[0.08em] uppercase text-[#806D75]">
            {t.hero.familyLine}
          </p>
        </motion.div>

        {/* 5. Subtle Scroll Indicator */}
        <motion.button
          type="button"
          onClick={onScrollDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.15 }}
          aria-label={t.hero.scrollCue}
          className="mt-8 sm:mt-10 inline-flex cursor-pointer flex-col items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#806D75] transition hover:text-[#49343D]"
        >
          <span>{t.hero.scrollCue}</span>
          <ChevronDown className="h-4 w-4 text-[#D6B477] animate-gentle-float" />
        </motion.button>
      </div>
    </section>
  );
};
