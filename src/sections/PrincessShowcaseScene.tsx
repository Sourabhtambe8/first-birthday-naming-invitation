import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { Cake, ChevronLeft, ChevronRight, Expand, Sparkles, Star, X } from 'lucide-react';
import { GalleryPhoto, INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { GoldenLotusDivider, WhiteBlueFloralCluster } from '../components/BotanicalOrnament';
import { TiltCard } from '../components/TiltCard';

const ALL_GALLERY = INVITATION_DATA.gallery;

export const PrincessShowcaseScene: React.FC = () => {
  const [sliderIdx, setSliderIdx] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { t, language } = useLanguage();

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? ALL_GALLERY[selectedIndex] : null;
  const selectedText = selectedPhoto ? t.showcase.galleryCaptions[selectedPhoto.id] : null;

  const handleNextLightbox = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % ALL_GALLERY.length);
  };

  const handlePrevLightbox = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + ALL_GALLERY.length) % ALL_GALLERY.length);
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

  const formatMonthPill = (idx: number) => {
    if (idx < 10) {
      const m = idx + 2;
      if (language === 'mr') {
        const digits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
        return String(m)
          .padStart(2, '0')
          .split('')
          .map((d) => digits[Number(d)] ?? d)
          .join('');
      }
      return String(m).padStart(2, '0');
    }
    return idx === 10 ? '✦' : '☼';
  };

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-[#D8ECFF] to-[#F4FAFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-[#0F4094]"
    >
      {/* Soft Luminous White & Golden Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(245,227,163,0.22)_45%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Scene 03: Sticky Split Central Portrait Showcase */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Central Spotlight Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 28, clipPath: 'inset(12% 10% 12% 10% round 140px)' }}
            whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:sticky lg:top-24 flex justify-center"
          >
            <div className="relative max-w-sm w-full">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(245,227,163,0.45)_45%,transparent_74%)] blur-xl animate-pulse-glow"
              />
              <TiltCard maxTilt={5} className="rounded-t-[190px] rounded-b-[34px]">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(10)}
                  className="group relative block w-full cursor-pointer text-left"
                  aria-label={t.showcase.portraitAria}
                >
                  <div className="royal-double-frame overflow-hidden rounded-t-[190px] rounded-b-[34px] bg-white p-2.5 shadow-[0_28px_65px_-14px_rgba(22,85,188,0.22)]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[180px] rounded-b-[26px]">
                      <img
                        src={INVITATION_DATA.assets.babyCloseupHat}
                        alt={t.showcase.portraitAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-[#E5C358] bg-[#1554B8]/92 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm opacity-95 transition group-hover:bg-[#0F4094]">
                        <Expand className="h-3.5 w-3.5 text-[#F5E3A3]" />
                        {t.showcase.zoomLabel}
                      </span>
                    </div>
                  </div>
                  <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-7 -left-7 w-28" />
                  <WhiteBlueFloralCluster flip className="pointer-events-none absolute -top-5 -right-7 w-24" />
                </button>
              </TiltCard>
            </div>
          </motion.div>

          {/* Editorial Title & Companion Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {t.showcase.eyebrow}
            </span>

            <h2 className="mt-4 font-mr-serif text-3xl sm:text-5xl font-bold text-[#0F4094]">
              {t.showcase.heading}
            </h2>
            <p className="mt-2 font-en-editorial italic text-xl sm:text-2xl text-[#1E6AE0]">
              {t.showcase.subtitle}
            </p>

            <p className="mt-4 font-mr-sans text-sm sm:text-base leading-relaxed text-[#0F4094]/80 max-w-xl mx-auto lg:mx-0">
              {t.showcase.description}
            </p>

            {/* Featured Companion Candid */}
            <button
              type="button"
              onClick={() => setSelectedIndex(9)}
              className="mt-7 flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-[#D4AF37]/55 bg-white/95 p-3 text-left shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D4AF37]/55">
                <img
                  src={INVITATION_DATA.assets.babyHatBalloon}
                  alt={t.showcase.companionAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_35%]"
                />
              </div>
              <div>
                <p className="font-mr-serif text-base font-bold text-[#0F4094]">
                  {t.showcase.companionTitle}
                </p>
                <p className="mt-0.5 font-mr-sans text-xs sm:text-sm text-[#1E6AE0]">
                  {t.showcase.companionSubtitle}
                </p>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Existing 3D Parallax & Kinetic Carousel (All 10 Monthly Birthday Images + Portraits) */}
        <div id="memories" className="mt-20 sm:mt-24">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/65 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {t.showcase.kineticEyebrow}
            </span>
            <h3 className="mt-3 font-mr-serif text-2xl sm:text-4xl font-bold text-[#0F4094]">
              {t.showcase.kineticHeading}
            </h3>
            <p className="mt-1.5 font-mr-sans text-xs sm:text-sm text-[#1E6AE0]">
              {t.showcase.kineticHint}
            </p>
            <GoldenLotusDivider className="mt-3" />
          </div>

          <div className="relative mx-auto mt-10 max-w-4xl" style={{ perspective: '1400px' }}>
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="relative flex h-[340px] sm:h-[420px] items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
            >
              {ALL_GALLERY.map((photo, idx) => {
                let offset = idx - sliderIdx;
                if (offset > ALL_GALLERY.length / 2) offset -= ALL_GALLERY.length;
                if (offset < -ALL_GALLERY.length / 2) offset += ALL_GALLERY.length;

                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;

                const item = t.showcase.galleryCaptions[photo.id];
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
                    className={`absolute w-[240px] sm:w-[310px] cursor-pointer overflow-hidden rounded-3xl border-2 bg-white p-2 shadow-[0_24px_55px_-14px_rgba(15,64,148,0.3)] ${
                      isCenter
                        ? 'border-[#D4AF37] ring-2 ring-[#7EC0FF]/70'
                        : 'border-white'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EEF7FF]">
                      <motion.img
                        src={photo.src}
                        alt={item.alt}
                        loading="lazy"
                        animate={{ x: offset * -14 }}
                        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                        className="h-full w-full object-contain p-0.5"
                      />
                      <span className="absolute top-2.5 left-2.5 rounded-full border border-[#E5C358] bg-royal-ribbon px-2.5 py-0.5 font-mr-sans text-[11px] font-bold text-white shadow">
                        {item.badge}
                      </span>
                    </div>
                    <div className="px-2 pt-2.5 pb-1.5 text-center">
                      <p className="truncate font-mr-serif text-sm sm:text-base font-bold text-[#0F4094]">
                        {item.caption}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Kinetic Controls & Month Timeline Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label={t.showcase.lightboxPrevAria}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/70 bg-white text-[#1554B8] shadow-sm transition hover:bg-[#1554B8] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#D4AF37]/50 bg-white/95 px-2.5 py-1.5 shadow-sm">
                {ALL_GALLERY.map((photo, idx) => {
                  const isActive = idx === sliderIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSliderIdx(idx)}
                      aria-label={t.showcase.galleryCaptions[photo.id].badge}
                      className={`cursor-pointer rounded-full px-2.5 py-1 font-mr-sans text-xs font-bold transition ${
                        isActive
                          ? 'bg-royal-ribbon text-white ring-1 ring-[#E5C358] shadow-sm'
                          : 'text-[#0F4094]/75 hover:bg-[#EBF5FF] hover:text-[#0F4094]'
                      }`}
                    >
                      {formatMonthPill(idx)}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label={t.showcase.lightboxNextAria}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/70 bg-white text-[#1554B8] shadow-sm transition hover:bg-[#1554B8] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scene 04: Two Special Celebrations */}
        <div className="mt-24 sm:mt-28">
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#D4AF37]/60 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
              {t.showcase.celebrationsEyebrow}
            </span>
            <h2 className="mt-4 font-mr-serif text-2xl sm:text-4xl font-bold text-[#0F4094]">
              {t.showcase.celebrationsHeading}
            </h2>
            <GoldenLotusDivider className="mt-3" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {t.showcase.celebrations.map((item, idx) => {
              const Icon = idx === 0 ? Cake : Star;
              return (
                <TiltCard key={item.id} maxTilt={4} className="rounded-3xl">
                  <motion.article
                    initial={{ opacity: 0, y: 28, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.75, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="royal-double-frame group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F7FBFF] to-[#EBF5FF] p-8 sm:p-10 text-[#0F4094] shadow-[0_22px_55px_-16px_rgba(22,85,188,0.18)] transition-shadow hover:shadow-[0_28px_65px_-14px_rgba(22,85,188,0.26)]"
                  >
                  <div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.18)_0%,transparent_70%)] transition-transform duration-500 group-hover:scale-125"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#E5C358] bg-royal-ribbon text-[#FFF3C4] shadow-lg">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="font-en-display text-xs tracking-[0.2em] uppercase text-[#9C7316]">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-mr-serif text-2xl sm:text-3xl font-bold text-[#0F4094]">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-en-editorial italic text-xl text-[#1E6AE0]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 font-mr-sans text-sm sm:text-base leading-relaxed text-[#0F4094]/80">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#1554B8]">
                    <span className="h-[1px] w-8 shrink-0 bg-[#D4AF37]" />
                    <span>{item.tagline}</span>
                  </div>
                </motion.article>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </div>

      {/* Responsive Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F4094]/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full overflow-hidden rounded-3xl border-2 border-[#D4AF37] bg-white p-3 text-[#0F4094] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.showcase.lightboxCloseAria}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-full bg-[#1554B8] p-2 text-white shadow-lg transition hover:bg-[#0F4094]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] max-h-[75vh] w-full overflow-hidden rounded-2xl bg-[#EEF7FF]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedText.alt}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4 px-3 pt-3 pb-1">
                <button
                  type="button"
                  onClick={handlePrevLightbox}
                  aria-label={t.showcase.lightboxPrevAria}
                  className="cursor-pointer rounded-full border border-[#D4AF37] p-2 text-[#1554B8] transition hover:bg-[#EBF5FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="text-center">
                  <span className="inline-block rounded-full bg-royal-ribbon px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {selectedText.badge}
                  </span>
                  <p className="mt-1 font-mr-serif text-base font-semibold text-[#0F4094]">
                    {selectedText.caption}
                  </p>
                  <p className="font-en-editorial italic text-xs text-[#1E6AE0]">
                    {selectedText.subcaption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNextLightbox}
                  aria-label={t.showcase.lightboxNextAria}
                  className="cursor-pointer rounded-full border border-[#D4AF37] p-2 text-[#1554B8] transition hover:bg-[#EBF5FF]"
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
