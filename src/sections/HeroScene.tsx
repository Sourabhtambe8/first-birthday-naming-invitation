import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ChevronDown, Sparkles } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  DharmaWheelWatermark,
  GoldCornerFiligree,
  GoldenLotusDivider,
  SoftCloudLayer,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';
import { MagneticButton } from '../components/MagneticButton';

interface HeroSceneProps {
  onEnterStory: () => void;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ onEnterStory }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const starRef = useRef<HTMLDivElement | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (starRef.current) {
        gsap.fromTo(
          starRef.current,
          { xPercent: -110, y: 20, opacity: 0, scale: 0.5 },
          {
            xPercent: 110,
            y: -14,
            opacity: 1,
            scale: 1.1,
            duration: 2.2,
            ease: 'power2.inOut',
            onComplete: () => {
              if (starRef.current) {
                gsap.to(starRef.current, { opacity: 0, duration: 0.6 });
              }
            },
          }
        );
      }

      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 1.05,
        stagger: 0.14,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#C7E3FF] via-[#E8F4FF] to-[#FFFFFF] px-4 pt-20 pb-14 sm:px-6 lg:px-10"
    >
      {/* Airy Baby-Blue & Pure-White Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.96)_0%,rgba(224,240,255,0.65)_48%,rgba(147,201,255,0.32)_100%)]"
      />

      {/* Subtle Dharma Wheel Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1E6AE0]/[0.06]"
      >
        <DharmaWheelWatermark className="h-[460px] w-[460px] sm:h-[640px] sm:w-[640px] animate-halo-spin" />
      </div>

      {/* Drifting Soft White Smoke Clouds */}
      <SoftCloudLayer className="absolute -top-6 left-0 w-[130%] -translate-x-[10%] opacity-65 animate-cloud-slow rotate-180" />
      <SoftCloudLayer className="absolute bottom-0 left-0 w-[125%] -translate-x-[8%] opacity-95 animate-cloud-reverse" />

      {/* Royal Baby-Blue Corner Filigree */}
      <GoldCornerFiligree className="pointer-events-none absolute top-3 left-3 h-16 w-16 sm:top-6 sm:left-6 sm:h-24 sm:w-24 opacity-60" />
      <GoldCornerFiligree className="pointer-events-none absolute top-3 right-3 h-16 w-16 sm:top-6 sm:right-6 sm:h-24 sm:w-24 scale-x-[-1] opacity-60" />

      {/* Travelling Luminous White Star Reveal */}
      <div
        ref={starRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 z-20 -translate-x-1/2 opacity-0"
      >
        <div className="h-3 w-3 rounded-full bg-white shadow-[0_0_26px_10px_rgba(255,255,255,0.95)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Top Spiritual Invocation */}
        <div className="hero-stagger mb-2">
          <p className="font-mr-serif text-lg sm:text-2xl font-bold tracking-wide text-[#0F4094] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
            {t.hero.greeting}
          </p>
          <GoldenLotusDivider className="mt-1.5" />
        </div>

        {/* Iconic Triad Composition: Buddha (Left) — Baby Portrait (Center) — Dr. Ambedkar (Right) */}
        <div className="hero-stagger relative mt-3 sm:mt-5 w-full max-w-4xl">
          <div className="grid grid-cols-12 items-center gap-2 sm:gap-6">
            {/* Left: Lord Buddha */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="col-span-3 flex flex-col items-center justify-self-end"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2.5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,transparent_72%)] animate-pulse-glow"
                />
                <div className="relative h-20 w-20 sm:h-32 sm:w-32 md:h-36 md:w-36 overflow-hidden rounded-full border-2 border-[#D4AF37] bg-white p-0.5 ring-2 ring-[#7EC0FF]/70 shadow-[0_14px_32px_rgba(30,106,224,0.18)]">
                  <img
                    src={INVITATION_DATA.assets.buddha}
                    alt={t.hero.buddhaAlt}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-4 -left-4 w-16 sm:w-24 opacity-95" />
              </div>
              <span className="mt-3 hidden sm:inline-block rounded-full bg-white/90 px-3 py-0.5 font-mr-sans text-xs font-semibold text-[#0F4094] shadow-sm border border-[#D2E9FF]">
                {t.hero.buddhaName}
              </span>
            </motion.div>

            {/* Center: Baby Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.15 }}
              className="col-span-6 flex flex-col items-center"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-5 sm:-inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(199,227,255,0.65)_48%,transparent_75%)] blur-md animate-pulse-glow"
                />

                {/* Airy Baby Blue, Pure White & Gold Arch Frame */}
                <div className="relative h-44 w-40 sm:h-64 sm:w-60 md:h-72 md:w-64 overflow-hidden rounded-t-[130px] rounded-b-[48px] border-[3px] border-[#D4AF37] bg-gradient-to-b from-[#7EC0FF] to-white p-1.5 ring-2 ring-white shadow-[0_24px_60px_-10px_rgba(22,85,188,0.28)]">
                  <div className="h-full w-full overflow-hidden rounded-t-[122px] rounded-b-[40px] border border-white bg-[#EBF5FF]">
                    <img
                      src={INVITATION_DATA.assets.babyHero}
                      alt={t.hero.babyAlt}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Flanking Floral Arrangements */}
                <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-5 -left-8 w-20 sm:w-28" />
                <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-5 -right-8 w-20 sm:w-28" />

                {/* Royal Blue & Gold Crown Crest */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#1554B8] px-3 py-1 shadow-lg border-2 border-[#E5C358]"
                >
                  <svg width="24" height="16" viewBox="0 0 28 20" fill="none">
                    <path
                      d="M3 16L1 5L8 10L14 2L20 10L27 5L25 16H3Z"
                      fill="#F5E3A3"
                      stroke="#D4AF37"
                      strokeWidth="1"
                    />
                    <circle cx="14" cy="2" r="1.6" fill="#FFFFFF" />
                    <circle cx="1" cy="5" r="1.5" fill="#FFF3C4" />
                    <circle cx="27" cy="5" r="1.5" fill="#FFF3C4" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Right: Dr. Babasaheb Ambedkar */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.25 }}
              className="col-span-3 flex flex-col items-center justify-self-start"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2.5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,transparent_72%)] animate-pulse-glow"
                />
                <div className="relative h-20 w-20 sm:h-32 sm:w-32 md:h-36 md:w-36 overflow-hidden rounded-full border-2 border-[#D4AF37] bg-white p-0.5 ring-2 ring-[#7EC0FF]/70 shadow-[0_14px_32px_rgba(30,106,224,0.18)]">
                  <img
                    src={INVITATION_DATA.assets.ambedkar}
                    alt={t.hero.ambedkarAlt}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-4 -right-4 w-16 sm:w-24 opacity-95" />
              </div>
              <span className="mt-3 hidden sm:inline-block rounded-full bg-white/90 px-3 py-0.5 font-mr-sans text-xs font-semibold text-[#0F4094] shadow-sm border border-[#D2E9FF]">
                {t.hero.ambedkarName}
              </span>
            </motion.div>
          </div>
        </div>

        {/* Poetic Story Intro */}
        <p
          className={`hero-stagger mt-7 text-base sm:text-lg text-[#1554B8] font-medium ${
            language === 'en' ? 'font-en-editorial italic' : 'font-mr-serif'
          }`}
        >
          {t.hero.poeticIntro}
        </p>

        {/* Royal Blue & Gold Ribbon Title */}
        <div className="hero-stagger mt-3 w-full max-w-2xl">
          <div className="relative mx-auto inline-block rounded-2xl border-2 border-[#E5C358] bg-royal-ribbon px-6 py-4 sm:px-10 sm:py-5 ring-2 ring-white/75 shadow-[0_20px_46px_-10px_rgba(22,85,188,0.38)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-xl border border-[#F5E3A3]/45"
            />
            <h1
              className={`text-2xl sm:text-4xl md:text-[2.65rem] font-bold leading-snug tracking-wide text-white drop-shadow-[0_2px_8px_rgba(15,64,148,0.3)] ${
                language === 'en' ? 'font-en-display' : 'font-mr-serif'
              }`}
            >
              {t.hero.eventTitle}
            </h1>
            <p className="mt-1 font-en-display text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#F5E3A3]">
              {t.hero.eventSubtitle}
            </p>
          </div>
        </div>

        {/* Date & Venue Pill Preview */}
        <p className="hero-stagger mt-4 rounded-full border border-[#D4AF37]/55 bg-white/95 px-4 py-1.5 font-mr-sans text-xs sm:text-base font-semibold text-[#0F4094] shadow-sm backdrop-blur-sm">
          {t.hero.previewLine}
        </p>

        {/* Main CTA Button */}
        <div className="hero-stagger mt-7">
          <MagneticButton
            onClick={onEnterStory}
            ariaLabel={t.hero.cta}
            className="group relative overflow-hidden rounded-full border-2 border-[#E5C358] bg-royal-ribbon px-8 py-3.5 text-base sm:text-lg font-semibold text-white ring-2 ring-[#7EC0FF]/60 shadow-[0_14px_34px_-6px_rgba(22,85,188,0.42)] transition hover:shadow-[0_18px_40px_-6px_rgba(212,175,55,0.48)]"
          >
            <Sparkles className="h-4 w-4 text-[#F5E3A3] transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-mr-serif tracking-wide">{t.hero.cta}</span>
            <ChevronDown className="h-4 w-4 text-[#F5E3A3] transition-transform duration-300 group-hover:translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
