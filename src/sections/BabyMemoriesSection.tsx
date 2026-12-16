import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Film, Sparkles, X } from 'lucide-react';
import { GalleryPhoto, INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider, DelicateFloralSprig } from '../components/BotanicalOrnament';

const ALL_GALLERY = INVITATION_DATA.gallery;
const MONTHLY_SEQUENCE = ALL_GALLERY.filter((p) => p.id.startsWith('month-'));

export const BabyMemoriesSection: React.FC = () => {
  const { t, language } = useLanguage();
  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const [activeSeqIdx, setActiveSeqIdx] = useState(0);
  const [sliderIdx, setSliderIdx] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Scroll-driven image sequence tracking across the 10 monthly story steps
  const { scrollYProgress } = useScroll({
    target: sequenceRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 26,
    restDelta: 0.001,
  });

  // Scroll-driven 3D parallax & depth transforms
  const parallaxWatermarkX = useTransform(smoothProgress, [0, 1], ['8%', '-14%']);
  const sequenceImageScale = useTransform(smoothProgress, [0, 0.5, 1], [0.985, 1.025, 0.995]);
  const progressBarWidth = useTransform(smoothProgress, [0, 1], ['10%', '100%']);

  // Desktop 3D mouse-tilt parallax for the active Cinema Stage
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 180, damping: 22 });
  const springTiltY = useSpring(tiltY, { stiffness: 180, damping: 22 });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const clamped = Math.max(0, Math.min(0.9999, latest));
      const nextIdx = Math.floor(clamped * MONTHLY_SEQUENCE.length);
      setActiveSeqIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const activePhoto = MONTHLY_SEQUENCE[activeSeqIdx] ?? MONTHLY_SEQUENCE[0];
  const activeCopy = t.memories.items[activePhoto.id];

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? ALL_GALLERY[selectedIndex] : null;
  const selectedItem = selectedPhoto ? t.memories.items[selectedPhoto.id] : null;

  const handleStepClick = (idx: number) => {
    setActiveSeqIdx(idx);
    setSliderIdx(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 9);
    tiltX.set(-py * 7);
  };

  const handleStageMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const handlePrevSlide = () => {
    setSliderIdx((prev) => (prev - 1 + ALL_GALLERY.length) % ALL_GALLERY.length);
  };

  const handleNextSlide = () => {
    setSliderIdx((prev) => (prev + 1) % ALL_GALLERY.length);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -280) {
      handleNextSlide();
    } else if (info.offset.x > 45 || info.velocity.x > 280) {
      handlePrevSlide();
    }
  };

  const handleNextLightbox = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % ALL_GALLERY.length);
  };

  const handlePrevLightbox = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + ALL_GALLERY.length) % ALL_GALLERY.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNextLightbox();
      if (e.key === 'ArrowLeft') handlePrevLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const formatNum = (num: number) => {
    if (language === 'mr') {
      const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
      return String(num)
        .padStart(2, '0')
        .split('')
        .map((d) => digits[Number(d)] ?? d)
        .join('');
    }
    return String(num).padStart(2, '0');
  };

  return (
    <section
      id="memories"
      className="relative overflow-x-clip bg-[#FBEAF0] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      {/* Scroll-Driven Parallax Background Watermark */}
      <motion.div
        aria-hidden="true"
        style={{ x: parallaxWatermarkX }}
        className="pointer-events-none absolute top-28 left-0 select-none whitespace-nowrap font-editorial text-[96px] sm:text-[165px] font-semibold tracking-widest text-[#D6B477]/[0.14]"
      >
        02 • 03 • 04 • 05 • 06 • 07 • 08 • 09 • 10 • 11
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#806D75]">
            <Film className="h-3.5 w-3.5 text-[#D6B477]" />
            <span>{t.memories.eyebrow}</span>
          </p>
          <h2
            className={`mt-3 text-[30px] sm:text-4xl lg:text-[48px] font-semibold leading-[1.18] text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.memories.heading}
          </h2>
          <p
            className={`mt-3 text-sm sm:text-base text-[#806D75] ${
              language === 'mr' ? 'font-mr' : 'font-body'
            }`}
          >
            {t.memories.subtitle}
          </p>
          <ChampagneDivider className="mt-4" />
        </motion.div>

        {/* STAGE 1: Scrollytelling & Scroll-Driven Image Sequence (Months 02 -> 11) */}
        <div
          ref={sequenceRef}
          className="mt-12 sm:mt-16 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Sticky Scroll-Driven Sequence Cinema Stage */}
          <div className="sticky top-16 z-20 lg:top-24 lg:col-span-6">
            <motion.div
              onMouseMove={handleStageMouseMove}
              onMouseLeave={handleStageMouseLeave}
              style={{
                rotateX: springTiltX,
                rotateY: springTiltY,
                transformStyle: 'preserve-3d',
              }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-3xl border border-[#D6B477]/50 bg-[#FFFDF8] p-3 sm:p-4 editorial-photo-shadow">
                {/* Top Sequence Status Bar */}
                <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#49343D] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#FFFDF8]">
                      {activeCopy.monthLabel}
                    </span>
                    <span className="font-editorial text-xs font-medium tracking-widest text-[#806D75]">
                      {formatNum(activeSeqIdx + 2)} / {formatNum(11)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(activeSeqIdx)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D6B477]/60 bg-[#FBEAF0]/70 px-3 py-1 text-[11px] font-medium text-[#49343D] transition hover:bg-[#F6DCE5]"
                  >
                    <Expand className="h-3 w-3 text-[#806D75]" />
                    <span className="hidden sm:inline">{t.memories.zoomLabel}</span>
                  </button>
                </div>

                {/* Studio Matted Sequence Frame (aspect-[4/3] + object-contain preserves 100% of every portrait/landscape photo) */}
                <motion.div
                  style={{ scale: sequenceImageScale }}
                  onClick={() => setSelectedIndex(activeSeqIdx)}
                  className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-[#FBEAF0]/70 via-[#FFFDF8] to-[#F6DCE5]/65"
                >
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={activePhoto.id}
                      src={activePhoto.src}
                      alt={activeCopy.alt}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 h-full w-full object-contain p-1"
                    />
                  </AnimatePresence>

                  {/* Month Number Watermark Pill */}
                  <div className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-[#D6B477]/50 bg-[#FFFDF8]/90 px-3 py-0.5 font-editorial text-xs font-semibold text-[#49343D] shadow-sm backdrop-blur-sm">
                    {formatNum(activeSeqIdx + 2)}
                  </div>
                </motion.div>

                {/* Scroll Progress Bar & Active Story Caption */}
                <div className="px-1 pt-3 pb-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F6DCE5]">
                    <motion.div
                      style={{ width: progressBarWidth }}
                      className="h-full rounded-full bg-gradient-to-r from-[#D6B477] to-[#49343D]"
                    />
                  </div>
                  <p
                    className={`mt-3 min-h-[44px] text-sm sm:text-base font-medium text-[#49343D] leading-relaxed ${
                      language === 'mr' ? 'font-mr' : 'font-body'
                    }`}
                  >
                    {activeCopy.caption}
                  </p>
                </div>
              </div>

              <DelicateFloralSprig className="pointer-events-none absolute -bottom-6 -left-6 hidden sm:block w-24 opacity-85" />
            </motion.div>
          </div>

          {/* Right: 10 Monthly Scrollytelling Steps */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-3.5">
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#806D75]">
                {t.memories.sequenceLabel}
              </span>
              <span
                className={`text-xs text-[#806D75] ${
                  language === 'mr' ? 'font-mr' : 'font-body'
                }`}
              >
                {t.memories.scrollHint}
              </span>
            </div>

            {MONTHLY_SEQUENCE.map((photo, idx) => {
              const item = t.memories.items[photo.id];
              const isActive = idx === activeSeqIdx;
              return (
                <motion.button
                  key={photo.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleStepClick(idx)}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4 }}
                  className={`group flex w-full cursor-pointer items-center gap-3.5 sm:gap-4 rounded-2xl border p-3 sm:p-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-[#D6B477] bg-[#FFFDF8] shadow-[0_16px_36px_-14px_rgba(73,52,61,0.22)] ring-1 ring-[#D6B477]/50 translate-x-1'
                      : 'border-[#D6B477]/30 bg-[#FFFDF8]/75 hover:bg-[#FFFDF8] hover:border-[#D6B477]/70'
                  }`}
                >
                  <div
                    className={`relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border transition ${
                      isActive ? 'border-[#D6B477]' : 'border-[#F6DCE5]'
                    } bg-[#FBEAF0]/50`}
                  >
                    <img
                      src={photo.src}
                      alt={item.alt}
                      loading="lazy"
                      style={{ objectPosition: photo.objectPosition }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                          isActive
                            ? 'bg-[#49343D] text-[#FFFDF8]'
                            : 'bg-[#F6DCE5] text-[#49343D]'
                        }`}
                      >
                        {item.monthLabel}
                      </span>
                      <span className="font-editorial text-[11px] text-[#806D75]">
                        #{formatNum(idx + 2)}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-sm sm:text-base font-medium text-[#49343D] leading-snug ${
                        language === 'mr' ? 'font-mr' : 'font-body'
                      }`}
                    >
                      {item.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* STAGE 2: 3D Parallax & Kinetic Slider Deck (All 12 Gallery Photos) */}
        <div className="mt-20 sm:mt-28">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D6B477]/50 bg-[#FFFDF8] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#806D75] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D6B477]" />
              {t.memories.kineticEyebrow}
            </span>
            <h3
              className={`mt-3 text-2xl sm:text-3xl font-semibold text-[#49343D] ${
                language === 'mr' ? 'font-mr-heading' : 'font-editorial'
              }`}
            >
              {t.memories.kineticHeading}
            </h3>
            <p
              className={`mt-1.5 text-xs sm:text-sm text-[#806D75] ${
                language === 'mr' ? 'font-mr' : 'font-body'
              }`}
            >
              {t.memories.kineticHint}
            </p>
          </div>

          {/* 3D Perspective Stage */}
          <div className="relative mx-auto mt-8 max-w-4xl" style={{ perspective: '1400px' }}>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="relative flex h-[330px] sm:h-[410px] items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
            >
              {ALL_GALLERY.map((photo, idx) => {
                let offset = idx - sliderIdx;
                if (offset > ALL_GALLERY.length / 2) offset -= ALL_GALLERY.length;
                if (offset < -ALL_GALLERY.length / 2) offset += ALL_GALLERY.length;

                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;

                const item = t.memories.items[photo.id];
                const isCenter = offset === 0;
                const translateX = offset * 175;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.82 : 0.66;
                const rotateY = offset * -24;
                const zIndex = 30 - absOffset * 10;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.42;

                return (
                  <motion.div
                    key={photo.id}
                    initial={false}
                    animate={{
                      x: translateX,
                      scale,
                      rotateY,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                    style={{ zIndex, transformStyle: 'preserve-3d' }}
                    onClick={() => (isCenter ? setSelectedIndex(idx) : setSliderIdx(idx))}
                    className={`absolute w-[235px] sm:w-[305px] cursor-pointer overflow-hidden rounded-3xl border bg-[#FFFDF8] p-2 shadow-[0_24px_55px_-14px_rgba(73,52,61,0.24)] ${
                      isCenter
                        ? 'border-[#D6B477] ring-2 ring-[#D6B477]/45'
                        : 'border-[#D6B477]/35'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#FBEAF0]/60">
                      <motion.img
                        src={photo.src}
                        alt={item.alt}
                        loading="lazy"
                        animate={{ x: offset * -14 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                        className="h-full w-full object-contain p-0.5"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-[#49343D]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFFDF8] shadow">
                        {item.monthLabel}
                      </span>
                    </div>
                    <div className="px-2 pt-2.5 pb-1.5 text-center">
                      <p
                        className={`truncate text-sm font-medium text-[#49343D] ${
                          language === 'mr' ? 'font-mr' : 'font-body'
                        }`}
                      >
                        {item.caption}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Kinetic Controls & Pill Jump Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label={t.memories.prevAria}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6B477]/65 bg-[#FFFDF8] text-[#49343D] shadow-sm transition hover:bg-[#49343D] hover:text-[#FFFDF8]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#D6B477]/45 bg-[#FFFDF8]/90 px-2.5 py-1.5 shadow-sm">
                {ALL_GALLERY.map((photo, idx) => {
                  const isActive = idx === sliderIdx;
                  const shortLabel =
                    idx < 10 ? formatNum(idx + 2) : idx === 10 ? '✦' : '☼';
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSliderIdx(idx)}
                      aria-label={t.memories.items[photo.id].monthLabel}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                        isActive
                          ? 'bg-[#49343D] text-[#FFFDF8] shadow-sm'
                          : 'text-[#806D75] hover:bg-[#F6DCE5] hover:text-[#49343D]'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label={t.memories.nextAria}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D6B477]/65 bg-[#FFFDF8] text-[#49343D] shadow-sm transition hover:bg-[#49343D] hover:text-[#FFFDF8]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox Modal with Touch Swipe & Arrow Navigation */}
      <AnimatePresence>
        {selectedPhoto && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#49343D]/85 p-3 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              key={selectedPhoto.id}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.changedTouches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const diff = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (diff > 45) handlePrevLightbox();
                if (diff < -45) handleNextLightbox();
              }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#D6B477]/50 bg-[#FFFDF8] p-3 sm:p-4 text-[#49343D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.memories.closeAria}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-full bg-[#49343D] p-2 text-[#FFFDF8] shadow transition hover:bg-[#5E444F]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative flex max-h-[74vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#FBEAF0]/55">
                <img
                  src={selectedPhoto.src}
                  alt={selectedItem.alt}
                  className="max-h-[74vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 px-2 pb-1">
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label={t.memories.prevAria}
                  className="cursor-pointer rounded-full border border-[#D6B477]/60 p-2.5 text-[#49343D] transition hover:bg-[#FBEAF0]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="text-center">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#806D75]">
                    {selectedItem.monthLabel}
                  </p>
                  <p
                    className={`mt-0.5 text-sm sm:text-base font-medium text-[#49343D] ${
                      language === 'mr' ? 'font-mr' : 'font-body'
                    }`}
                  >
                    {selectedItem.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label={t.memories.nextAria}
                  className="cursor-pointer rounded-full border border-[#D6B477]/60 p-2.5 text-[#49343D] transition hover:bg-[#FBEAF0]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
