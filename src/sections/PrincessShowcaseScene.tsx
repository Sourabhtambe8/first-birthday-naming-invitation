import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cake, ChevronLeft, ChevronRight, Expand, Sparkles, Star, X } from 'lucide-react';
import { GalleryPhoto, INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { GoldenLotusDivider, WhiteBlueFloralCluster } from '../components/BotanicalOrnament';

export const PrincessShowcaseScene: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { t } = useLanguage();

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? INVITATION_DATA.gallery[selectedIndex] : null;
  const selectedText = selectedPhoto ? t.showcase.galleryCaptions[selectedPhoto.id] : null;

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % INVITATION_DATA.gallery.length);
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (selectedIndex - 1 + INVITATION_DATA.gallery.length) % INVITATION_DATA.gallery.length
    );
  };

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF7FF] via-[#D8ECFF] to-[#F4FAFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-[#0F4094]"
    >
      {/* Soft Luminous White Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Scene 03: Central Portrait Showcase */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Central Spotlight Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-6 flex justify-center"
          >
            <div className="relative max-w-sm w-full">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(169,214,255,0.55)_48%,transparent_74%)] blur-xl animate-pulse-glow"
              />
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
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
                    <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full border border-white/80 bg-[#1554B8]/90 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm opacity-95 transition group-hover:bg-[#0F4094]">
                      <Expand className="h-3.5 w-3.5 text-[#EBF5FF]" />
                      {t.showcase.zoomLabel}
                    </span>
                  </div>
                </div>
                <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-7 -left-7 w-28" />
                <WhiteBlueFloralCluster flip className="pointer-events-none absolute -top-5 -right-7 w-24" />
              </button>
            </div>
          </motion.div>

          {/* Editorial Title & Memory Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#7EC0FF]/70 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#1E6AE0]" />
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

            {/* Interactive Thumbnail Strip (All Real Baby Photos) */}
            <div className="mt-7 grid grid-cols-5 gap-2.5 sm:gap-3">
              {INVITATION_DATA.gallery.map((photo, idx) => {
                const cap = t.showcase.galleryCaptions[photo.id];
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={cap.caption}
                    className="group relative cursor-pointer overflow-hidden rounded-xl border-2 border-white bg-white p-0.5 ring-1 ring-[#7EC0FF]/60 shadow-md transition hover:-translate-y-1 hover:ring-[#1554B8]"
                  >
                    <div className="aspect-[3/4] overflow-hidden rounded-lg">
                      <img
                        src={photo.src}
                        alt={cap.alt}
                        loading="lazy"
                        style={{ objectPosition: photo.objectPosition }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Featured Companion Candid */}
            <button
              type="button"
              onClick={() => setSelectedIndex(3)}
              className="mt-6 flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-[#7EC0FF]/60 bg-white/95 p-3 text-left shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#A9D6FF]">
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

        {/* Scene 04: Two Special Celebrations */}
        <div className="mt-24 sm:mt-32">
          <div className="text-center">
            <span className="inline-block rounded-full border border-[#7EC0FF]/70 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#1554B8] shadow-sm">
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
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: idx * 0.15 }}
                  whileHover={{ y: -6 }}
                  className="royal-double-frame group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#F7FBFF] to-[#EBF5FF] p-8 sm:p-10 text-[#0F4094] shadow-[0_22px_55px_-16px_rgba(22,85,188,0.18)] transition-shadow"
                >
                  <div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(126,192,255,0.28)_0%,transparent_70%)] transition-transform duration-500 group-hover:scale-125"
                    />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white bg-royal-ribbon text-white shadow-lg">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="font-en-display text-xs tracking-[0.2em] uppercase text-[#1E6AE0]">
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
                    <span className="h-[1px] w-8 shrink-0 bg-[#7EC0FF]" />
                    <span>{item.tagline}</span>
                  </div>
                </motion.article>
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F4094]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full overflow-hidden rounded-3xl border-2 border-white bg-white p-3 text-[#0F4094] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.showcase.lightboxCloseAria}
                className="absolute top-5 right-5 z-10 cursor-pointer rounded-full bg-[#1554B8] p-2 text-white shadow-lg transition hover:bg-[#0F4094]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[3/4] max-h-[75vh] w-full overflow-hidden rounded-2xl bg-[#EEF7FF]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedText.alt}
                  style={{ objectPosition: selectedPhoto.objectPosition }}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4 px-3 pt-3 pb-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t.showcase.lightboxPrevAria}
                  className="cursor-pointer rounded-full border border-[#7EC0FF] p-2 text-[#1554B8] transition hover:bg-[#EBF5FF]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="text-center">
                  <p className="font-mr-serif text-base font-semibold text-[#0F4094]">
                    {selectedText.caption}
                  </p>
                  <p className="font-en-editorial italic text-xs text-[#1E6AE0]">
                    {selectedText.subcaption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t.showcase.lightboxNextAria}
                  className="cursor-pointer rounded-full border border-[#7EC0FF] p-2 text-[#1554B8] transition hover:bg-[#EBF5FF]"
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
