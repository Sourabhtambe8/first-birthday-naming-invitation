import React, { useEffect, useRef } from 'react';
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
import { TiltCard } from '../components/TiltCard';

interface HeroSceneProps {
  onEnterStory: () => void;
  ready?: boolean;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ onEnterStory, ready = true }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const starRef = useRef<HTMLDivElement | null>(null);
  const triadRef = useRef<HTMLDivElement | null>(null);
  const hasPlayedRef = useRef(false);
  const { t, language } = useLanguage();

  // Desktop-only subtle 3D parallax reaction to cursor inside Hero
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const section = sectionRef.current;
    if (prefersReduced || !finePointer || !section) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;

      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!sectionRef.current) return;
          gsap.to('.hero-cloud-top', {
            x: targetX * -24,
            y: targetY * -12,
            duration: 1.1,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to('.hero-cloud-bottom', {
            x: targetX * 26,
            y: targetY * 10,
            duration: 1.1,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to('.hero-parallax-depth', {
            x: targetX * 14,
            y: targetY * 10,
            duration: 0.9,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        });
      }
    };

    section.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      section.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Prepare initial hidden choreography state before preloader exits
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (hasPlayedRef.current) return;

      gsap.set('.hero-cloud-top', { xPercent: -6, opacity: 0.2 });
      gsap.set('.hero-cloud-bottom', { xPercent: 6, opacity: 0.25 });
      gsap.set('.hero-floral-left', { x: -32, y: 32, scale: 0.78, opacity: 0 });
      gsap.set('.hero-floral-right', { x: 32, y: 32, scale: 0.78, opacity: 0 });
      gsap.set('.hero-baby-mask', {
        clipPath: 'circle(6% at 50% 42%)',
        scale: 1.1,
        opacity: 0.2,
      });
      gsap.set('.hero-baby-frame', { scale: 0.92, opacity: 0 });
      gsap.set('.hero-portrait-left', { x: -42, opacity: 0, scale: 0.92 });
      gsap.set('.hero-portrait-right', { x: 42, opacity: 0, scale: 0.92 });
      gsap.set('.hero-filigree-solid', {
        strokeDasharray: 240,
        strokeDashoffset: 240,
        opacity: 0,
      });
      gsap.set('.hero-gold-ring-draw', {
        strokeDasharray: 860,
        strokeDashoffset: 860,
        opacity: 0,
      });
      gsap.set('.hero-stagger', { y: 24, opacity: 0 });
      gsap.set('.hero-cta-wrap', { y: 22, opacity: 0, scale: 0.94 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Trigger 8-step cinematic hero opening as preloader transitions out
  useEffect(() => {
    if (!ready || hasPlayedRef.current || !sectionRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    hasPlayedRef.current = true;

    if (prefersReduced) {
      gsap.set(
        '.hero-cloud-top, .hero-cloud-bottom, .hero-floral-left, .hero-floral-right, .hero-baby-mask, .hero-baby-frame, .hero-portrait-left, .hero-portrait-right, .hero-stagger, .hero-cta-wrap',
        { clearProps: 'all' }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // STEP 1: Royal-blue & white clouds part smoothly + luminous star sweep
      tl.to('.hero-cloud-top', { xPercent: 0, opacity: 0.72, duration: 0.9 }, 0)
        .to('.hero-cloud-bottom', { xPercent: 0, opacity: 0.95, duration: 0.9 }, 0);

      if (starRef.current) {
        tl.fromTo(
          starRef.current,
          { xPercent: -115, y: 18, opacity: 0, scale: 0.6 },
          {
            xPercent: 115,
            y: -14,
            opacity: 1,
            scale: 1.15,
            duration: 1.25,
            ease: 'power2.inOut',
            onComplete: () => {
              if (starRef.current) {
                gsap.to(starRef.current, { opacity: 0, duration: 0.4 });
              }
            },
          },
          0.02
        );
      }

      // STEP 3: White & blue lotus floral clusters blossom from bottom corners
      tl.to(
        '.hero-floral-left, .hero-floral-right',
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 0.95,
          duration: 0.75,
          stagger: 0.06,
        },
        0.06
      );

      // STEP 4: Original baby photograph emerges from center via smooth arch mask reveal
      tl.to('.hero-baby-frame', { scale: 1, opacity: 1, duration: 0.65 }, 0.1)
        .to(
          '.hero-baby-mask',
          {
            clipPath: 'circle(85% at 50% 50%)',
            scale: 1,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
          },
          0.14
        );

      // STEP 5: Lord Buddha (left) and Dr. Babasaheb Ambedkar (right) enter gracefully
      tl.to(
        '.hero-portrait-left, .hero-portrait-right',
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
        },
        0.24
      );

      // STEP 6: Golden ornamental frame & corner filigree draw around the central composition
      tl.to(
        '.hero-filigree-solid, .hero-gold-ring-draw',
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power2.inOut',
          stagger: 0.05,
        },
        0.28
      );

      // STEP 7: Staggered typography reveal (॥ जय भीम ॥ -> A Beautiful Beginning -> Title -> Preview)
      tl.to(
        '.hero-stagger',
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
        },
        0.32
      );

      // STEP 8: Primary CTA "आमंत्रण पहा" reveal with golden glow
      tl.to(
        '.hero-cta-wrap',
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: 'back.out(1.4)',
        },
        0.58
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#C7E3FF] via-[#E8F4FF] to-[#FFFFFF] px-4 pt-20 pb-14 sm:px-6 lg:px-10"
    >
      {/* Airy Baby-Blue, Pure-White & Subtle Golden Center Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,0.98)_0%,rgba(245,227,163,0.16)_32%,rgba(216,236,255,0.68)_58%,rgba(147,201,255,0.34)_100%)]"
      />

      {/* Subtle Dharma Wheel Watermark */}
      <div
        aria-hidden="true"
        className="hero-parallax-depth pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1E6AE0]/[0.06]"
      >
        <DharmaWheelWatermark className="h-[460px] w-[460px] sm:h-[640px] sm:w-[640px] animate-halo-spin" />
      </div>

      {/* Drifting Soft White Smoke Clouds (Parallax Layer) */}
      <SoftCloudLayer className="hero-cloud-top absolute -top-6 left-0 w-[130%] -translate-x-[10%] opacity-65 animate-cloud-slow rotate-180" />
      <SoftCloudLayer className="hero-cloud-bottom absolute bottom-0 left-0 w-[125%] -translate-x-[8%] opacity-95 animate-cloud-reverse" />

      {/* Hero Corner Botanical Lotus Accents Rising from Bottom Corners */}
      <WhiteBlueFloralCluster className="hero-floral-left pointer-events-none absolute -bottom-6 -left-6 w-28 sm:w-44 md:w-52 opacity-90" />
      <WhiteBlueFloralCluster
        flip
        className="hero-floral-right pointer-events-none absolute -bottom-6 -right-6 w-28 sm:w-44 md:w-52 opacity-90"
      />

      {/* Top Ornamental Filigree Corners */}
      <GoldCornerFiligree className="hero-filigree pointer-events-none absolute top-3 left-3 h-16 w-16 sm:top-6 sm:left-6 sm:h-24 sm:w-24 opacity-75" />
      <GoldCornerFiligree className="hero-filigree pointer-events-none absolute top-3 right-3 h-16 w-16 sm:top-6 sm:right-6 sm:h-24 sm:w-24 scale-x-[-1] opacity-75" />

      {/* Travelling Luminous Golden-White Star Reveal */}
      <div
        ref={starRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/2 z-20 -translate-x-1/2 opacity-0"
      >
        <div className="h-3 w-3 rounded-full bg-[#FFF7D6] shadow-[0_0_28px_12px_rgba(245,227,163,0.92)]" />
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
        <div ref={triadRef} className="relative mt-3 sm:mt-5 w-full max-w-4xl">
          <div className="grid grid-cols-12 items-center gap-2 sm:gap-6">
            {/* Left: Lord Buddha */}
            <div className="hero-portrait-left col-span-3 flex flex-col items-center justify-self-end">
              <TiltCard maxTilt={5} glare={false}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(245,227,163,0.28)_55%,transparent_76%)] animate-pulse-glow"
                  />
                  <div className="relative h-24 w-24 sm:h-36 sm:w-36 md:h-40 md:w-40">
                    <img
                      src={INVITATION_DATA.assets.buddha}
                      alt={t.hero.buddhaAlt}
                      className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(15,64,148,0.22)]"
                    />
                  </div>
                </div>
              </TiltCard>
              <span className="mt-3 hidden sm:inline-block rounded-full bg-white/90 px-3 py-0.5 font-mr-sans text-xs font-semibold text-[#0F4094] shadow-sm border border-[#D2E9FF]">
                {t.hero.buddhaName}
              </span>
            </div>

            {/* Center: Baby Portrait with Golden Ornamental Frame & Image-Mask Reveal */}
            <div className="col-span-6 flex flex-col items-center">
              <TiltCard maxTilt={6} className="rounded-t-[130px] rounded-b-[48px]">
                <div className="hero-baby-frame relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-5 sm:-inset-8 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(245,227,163,0.34)_38%,rgba(199,227,255,0.65)_60%,transparent_78%)] blur-md animate-pulse-glow"
                  />

                  {/* Self-Drawing Golden Arch Contour SVG */}
                  <svg
                    viewBox="0 0 264 300"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] z-10"
                  >
                    <path
                      d="M12 136C12 65 65 12 132 12C199 12 252 65 252 136V242C252 268 232 288 206 288H58C32 288 12 268 12 242V136Z"
                      stroke="url(#heroArchGoldStroke)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      className="hero-gold-ring-draw"
                    />
                    <defs>
                      <linearGradient id="heroArchGoldStroke" x1="12" y1="12" x2="252" y2="288" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#FFF2B8" />
                        <stop offset="0.5" stopColor="#D4AF37" />
                        <stop offset="1" stopColor="#7EC0FF" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Airy Baby Blue, Pure White & Gold Arch Frame */}
                  <div className="relative h-44 w-40 sm:h-64 sm:w-60 md:h-72 md:w-64 overflow-hidden rounded-t-[130px] rounded-b-[48px] border-[3px] border-[#D4AF37] bg-gradient-to-b from-[#7EC0FF] to-white p-1.5 ring-2 ring-white shadow-[0_24px_60px_-10px_rgba(22,85,188,0.28)]">
                    <div className="hero-baby-mask h-full w-full overflow-hidden rounded-t-[122px] rounded-b-[40px] border border-white bg-[#EBF5FF]">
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
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#1554B8] px-3 py-1 shadow-lg border-2 border-[#E5C358]"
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
              </TiltCard>
            </div>

            {/* Right: Dr. Babasaheb Ambedkar */}
            <div className="hero-portrait-right col-span-3 flex flex-col items-center justify-self-start">
              <TiltCard maxTilt={5} glare={false}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(245,227,163,0.28)_55%,transparent_76%)] animate-pulse-glow"
                  />
                  <div className="relative h-24 w-24 sm:h-36 sm:w-36 md:h-40 md:w-40">
                    <img
                      src={INVITATION_DATA.assets.ambedkar}
                      alt={t.hero.ambedkarAlt}
                      className="h-full w-full object-contain drop-shadow-[0_12px_24px_rgba(15,64,148,0.22)]"
                    />
                  </div>
                </div>
              </TiltCard>
              <span className="mt-3 hidden sm:inline-block rounded-full bg-white/90 px-3 py-0.5 font-mr-sans text-xs font-semibold text-[#0F4094] shadow-sm border border-[#D2E9FF]">
                {t.hero.ambedkarName}
              </span>
            </div>
          </div>
        </div>

        {/* Poetic Story Intro & A Beautiful Beginning Accent */}
        <div className="hero-stagger mt-7 space-y-1">
          <p className="font-en-editorial italic text-sm sm:text-base tracking-[0.16em] uppercase text-[#9C7316]">
            A Beautiful Beginning
          </p>
          <p
            className={`text-base sm:text-lg text-[#1554B8] font-medium ${
              language === 'en' ? 'font-en-editorial italic' : 'font-mr-serif'
            }`}
          >
            {t.hero.poeticIntro}
          </p>
        </div>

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
        <div className="hero-cta-wrap mt-7">
          <MagneticButton
            onClick={onEnterStory}
            ariaLabel={t.hero.cta}
            className="cta-gold-sheen group relative overflow-hidden rounded-full border-2 border-[#E5C358] bg-royal-ribbon px-8 py-3.5 text-base sm:text-lg font-semibold text-white ring-2 ring-[#7EC0FF]/60 shadow-[0_14px_34px_-6px_rgba(22,85,188,0.42),0_0_24px_rgba(229,195,88,0.32)] transition hover:shadow-[0_18px_40px_-6px_rgba(212,175,55,0.58)]"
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
