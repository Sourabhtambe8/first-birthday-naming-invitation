import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  DharmaWheelWatermark,
  GoldenLotusDivider,
  WhiteBlueFloralCluster,
} from '../components/BotanicalOrnament';

export const SpiritualFamilySection: React.FC = () => {
  return (
    <section
      id="family"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#EBF5FF] to-[#D6EAFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-[#0F4094]"
    >
      <div className="mx-auto max-w-5xl">
        {/* Part A: Respectful Buddhist Spiritual Section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          className="royal-double-frame relative overflow-hidden rounded-[32px] bg-gradient-to-b from-[#FFFFFF] to-[#F4FAFF] p-7 sm:p-12 text-center shadow-[0_26px_60px_-18px_rgba(22,85,188,0.18)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1E6AE0]/[0.05]"
          >
            <DharmaWheelWatermark className="h-80 w-80" />
          </div>

          <WhiteBlueFloralCluster className="pointer-events-none absolute -bottom-6 -left-6 w-28 opacity-85" />
          <WhiteBlueFloralCluster flip className="pointer-events-none absolute -bottom-6 -right-6 w-28 opacity-85" />

          <div className="relative z-10">
            <p className="font-mr-serif text-lg sm:text-xl font-bold text-[#1554B8]">
              {INVITATION_DATA.spiritualGreeting}
            </p>
            <p className="mt-1 font-en-editorial italic text-sm text-[#1E6AE0]">
              With Peace, Compassion & Blessings of the Triple Gem
            </p>
            <GoldenLotusDivider className="mt-3" />

            {/* Lord Buddha & Dr. Babasaheb Ambedkar Respectful Portraits */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
              <div className="flex flex-col items-center">
                <div className="h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-2 border-white bg-white p-0.5 ring-4 ring-[#CDE7FF] shadow-lg">
                  <img
                    src={INVITATION_DATA.assets.buddha}
                    alt="भगवान गौतम बुद्ध"
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-3 font-mr-serif text-sm sm:text-base font-semibold text-[#0F4094]">
                  तथागत भगवान गौतम बुद्ध
                </p>
              </div>

              {/* Bhante Blessing Centerpiece */}
              <div className="flex flex-col items-center">
                <div className="inline-block rounded-full border border-white bg-royal-ribbon px-6 py-1.5 font-mr-serif text-sm sm:text-base font-bold text-white shadow-md">
                  {INVITATION_DATA.bhanteTitle}
                </div>
                <div className="mt-3 rounded-2xl border border-[#A9D6FF] bg-white px-6 py-3 shadow-sm">
                  <p className="font-en-display text-base sm:text-xl font-semibold tracking-wide text-[#0F4094]">
                    {INVITATION_DATA.bhanteName}
                  </p>
                </div>
                <p className="mt-2 font-mr-sans text-xs text-[#1E6AE0]">
                  पावन सानिध्य व मंगल आशीर्वाद
                </p>
              </div>

              <div className="flex flex-col items-center">
                <div className="h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-full border-2 border-white bg-white p-0.5 ring-4 ring-[#CDE7FF] shadow-lg">
                  <img
                    src={INVITATION_DATA.assets.ambedkar}
                    alt="भारतरत्न डॉ. बाबासाहेब आंबेडकर"
                    loading="lazy"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <p className="mt-3 font-mr-serif text-sm sm:text-base font-semibold text-[#0F4094]">
                  डॉ. बाबासाहेब आंबेडकर
                </p>
              </div>
            </div>

            {/* Chaitya / Stupa Artwork */}
            <div className="mx-auto mt-8 max-w-sm">
              <img
                src={INVITATION_DATA.assets.stupa}
                alt="बौद्ध स्तूप व बोधिवृक्ष"
                loading="lazy"
                className="mx-auto h-auto w-full opacity-95 mix-blend-multiply"
              />
            </div>
          </div>
        </motion.div>

        {/* Part B: Family Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#7EC0FF]/70 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.22em] text-[#1554B8] shadow-sm">
            Our Family, Our Happiness
          </span>
          <h2 className="mt-3 font-mr-serif text-2xl sm:text-3xl font-bold text-[#0F4094]">
            स्नेही परिवार व निमंत्रक
          </h2>
          <p className="mt-1 font-en-editorial italic text-base sm:text-lg text-[#1E6AE0]">
            Your presence will make our little one&apos;s special day even more beautiful.
          </p>

          <div className="mt-8 space-y-6">
            {/* Parents */}
            <div className="royal-double-frame mx-auto max-w-2xl rounded-3xl bg-white p-6">
              <div className="inline-block rounded-full bg-royal-ribbon px-6 py-1 font-mr-serif text-sm sm:text-base font-bold text-white shadow">
                {INVITATION_DATA.parentsTitle}
              </div>
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 font-mr-serif text-lg sm:text-xl font-semibold text-[#0F4094]">
                <span>{INVITATION_DATA.parents[0]}</span>
                <span className="hidden sm:inline text-[#7EC0FF]" aria-hidden="true">
                  |
                </span>
                <span>{INVITATION_DATA.parents[1]}</span>
              </div>
            </div>

            {/* Grandparents */}
            <div className="royal-double-frame mx-auto max-w-3xl rounded-3xl bg-white p-6">
              <div className="inline-block rounded-full bg-royal-ribbon px-6 py-1 font-mr-serif text-sm sm:text-base font-bold text-white shadow">
                {INVITATION_DATA.grandparentsTitle}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:divide-x sm:divide-[#CDE7FF]">
                <div className="space-y-1 font-mr-serif text-base sm:text-lg font-medium text-[#0F4094]">
                  {INVITATION_DATA.grandparentsLeft.map((name) => (
                    <p key={name}>{name}</p>
                  ))}
                </div>
                <div className="space-y-1 font-mr-serif text-base sm:text-lg font-medium text-[#0F4094]">
                  {INVITATION_DATA.grandparentsRight.map((name) => (
                    <p key={name}>{name}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Little Inviter */}
            <div className="mx-auto max-w-xl rounded-full border border-[#7EC0FF]/70 bg-white px-6 py-3 shadow-sm">
              <p className="font-mr-serif text-base sm:text-lg font-semibold text-[#1554B8]">
                {INVITATION_DATA.littleInviterLabel}{' '}
                <span className="text-[#0F4094] font-bold">{INVITATION_DATA.littleInviterName}</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Part C: Contact Section */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="mt-14 rounded-3xl border-2 border-white bg-royal-ribbon p-6 sm:p-8 text-center text-white ring-2 ring-[#7EC0FF]/60 shadow-[0_24px_55px_-14px_rgba(22,85,188,0.35)]"
        >
          <p className="font-mr-serif text-xl sm:text-2xl font-bold text-white">
            {INVITATION_DATA.contactsTitle}
          </p>
          <p className="mt-1 font-mr-sans text-xs sm:text-sm text-[#EBF5FF]">
            कोणत्याही मदतीसाठी किंवा मार्गदर्शनासाठी संपर्क साधा
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
            {INVITATION_DATA.contacts.map((contact) => (
              <div
                key={contact.display}
                className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-white/35 bg-white/15 p-4 backdrop-blur-sm"
              >
                <span className="font-en-display text-lg sm:text-xl font-semibold tracking-wider text-white">
                  {contact.display}
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href={contact.tel}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#1554B8] shadow transition hover:bg-[#EBF5FF]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                      '॥ जय भीम ॥ प्रथम वाढदिवस व नामकरण सोहळ्याच्या आमंत्रणाबद्दल धन्यवाद!'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1C9D52] px-4 py-1.5 text-xs font-semibold text-white shadow transition hover:bg-[#158343]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
