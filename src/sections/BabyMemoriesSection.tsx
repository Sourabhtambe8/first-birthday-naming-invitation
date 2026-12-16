import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto, INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { ChampagneDivider } from '../components/BotanicalOrnament';

export const BabyMemoriesSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const { t, language } = useLanguage();

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? INVITATION_DATA.gallery[selectedIndex] : null;
  const selectedItem = selectedPhoto ? t.memories.items[selectedPhoto.id] : null;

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

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="memories"
      className="relative overflow-hidden bg-[#FBEAF0] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#806D75]">
            {t.memories.eyebrow}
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

        {/* Asymmetrical Masonry-Inspired Editorial Gallery (Natural Aspect Ratios Preserved) */}
        <div className="mt-12 sm:mt-16 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {INVITATION_DATA.gallery.map((photo, idx) => {
            const item = t.memories.items[photo.id];
            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: (idx % 3) * 0.08 }}
                className="break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={item.caption}
                  className="group block w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D6B477]/35 bg-[#FFFDF8] p-2 text-left editorial-photo-shadow transition-shadow hover:shadow-[0_26px_64px_-16px_rgba(73,52,61,0.22)]"
                >
                  <div
                    className="relative w-full overflow-hidden rounded-xl bg-[#F6DCE5]/40"
                    style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  >
                    <img
                      src={photo.src}
                      alt={item.alt}
                      loading="lazy"
                      style={{ objectPosition: photo.objectPosition }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="px-2 pt-3 pb-1.5 flex items-baseline justify-between gap-3">
                    <span
                      className={`text-sm font-medium text-[#49343D] ${
                        language === 'mr' ? 'font-mr' : 'font-body'
                      }`}
                    >
                      {item.caption}
                    </span>
                    <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-[#806D75]">
                      {item.monthLabel}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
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
                if (diff > 45) handlePrev();
                if (diff < -45) handleNext();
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
                  onClick={handlePrev}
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
                  onClick={handleNext}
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
