import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import {
  BirthdayCandleMotif,
  ChampagneDivider,
  NamingLotusMotif,
} from '../components/BotanicalOrnament';

export const TwoCelebrationsSection: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-[#FBEAF0] py-16 sm:py-24 lg:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#806D75]">
            {t.celebrations.eyebrow}
          </p>
          <h2
            className={`mt-3 text-[30px] sm:text-4xl lg:text-[48px] font-semibold leading-[1.18] text-[#49343D] ${
              language === 'mr' ? 'font-mr-heading' : 'font-editorial'
            }`}
          >
            {t.celebrations.heading}
          </h2>
          <ChampagneDivider className="mt-4" />
        </motion.div>

        {/* Balanced Split-Screen Editorial Layout on Desktop / Vertically Stacked on Mobile */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[#D6B477]/45">
          {/* Celebration A — First Birthday */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center lg:pr-12"
          >
            <div className="group w-full max-w-md overflow-hidden rounded-3xl bg-[#FFFDF8] p-2.5 border border-[#D6B477]/35 editorial-photo-shadow">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <img
                  src={INVITATION_DATA.assets.firstBirthdayPhoto}
                  alt={t.celebrations.birthday.photoAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[52%_32%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center max-w-md">
              <BirthdayCandleMotif className="h-12 w-12" />
              <span className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-[#806D75]">
                {t.celebrations.birthday.label}
              </span>
              <h3
                className={`mt-2 text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.celebrations.birthday.title}
              </h3>
              <p
                className={`mt-1 text-base sm:text-lg text-[#806D75] ${
                  language === 'mr' ? 'font-mr' : 'font-editorial italic'
                }`}
              >
                {t.celebrations.birthday.subtitle}
              </p>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed text-[#49343D]/90 ${
                  language === 'mr' ? 'font-mr' : 'font-body'
                }`}
              >
                {t.celebrations.birthday.message}
              </p>
            </div>
          </motion.article>

          {/* Celebration B — Naming Ceremony */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center border-t border-[#D6B477]/35 pt-14 lg:border-t-0 lg:pt-0 lg:pl-12"
          >
            <div className="group w-full max-w-md overflow-hidden rounded-3xl bg-[#FFFDF8] p-2.5 border border-[#D6B477]/35 editorial-photo-shadow">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <img
                  src={INVITATION_DATA.assets.namingCeremonyPhoto}
                  alt={t.celebrations.naming.photoAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_38%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center max-w-md">
              <NamingLotusMotif className="h-12 w-12" />
              <span className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-[#806D75]">
                {t.celebrations.naming.label}
              </span>
              <h3
                className={`mt-2 text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#49343D] ${
                  language === 'mr' ? 'font-mr-heading' : 'font-editorial'
                }`}
              >
                {t.celebrations.naming.title}
              </h3>
              <p
                className={`mt-1 text-base sm:text-lg text-[#806D75] ${
                  language === 'mr' ? 'font-mr' : 'font-editorial italic'
                }`}
              >
                {t.celebrations.naming.subtitle}
              </p>
              <p
                className={`mt-3 text-sm sm:text-base leading-relaxed text-[#49343D]/90 ${
                  language === 'mr' ? 'font-mr' : 'font-body'
                }`}
              >
                {t.celebrations.naming.message}
              </p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
