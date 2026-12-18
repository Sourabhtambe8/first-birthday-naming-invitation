import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { useLanguage } from '../i18n/LanguageProvider';
import { GoldenLotusDivider } from '../components/BotanicalOrnament';
import { LuxuryWatch } from '../components/LuxuryWatch';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(INVITATION_DATA.eventIsoStart).getTime();
  const now = Date.now();
  const diff = target - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    reached: false,
  };
}

const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const DEC_2026_LEADING_BLANKS = [0, 1];

export const EventDetailsScene: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);
  const { t } = useLanguage();

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const downloadIcsFile = () => {
    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Birthday & Naming Ceremony Invitation//MR-EN',
      'BEGIN:VEVENT',
      'UID:first-birthday-naming-20261222@jadhavfamily',
      'DTSTAMP:20261215T073000Z',
      'DTSTART;TZID=Asia/Kolkata:20261222T180000',
      'DTEND;TZID=Asia/Kolkata:20261222T220000',
      `SUMMARY:${t.details.icsSummary}`,
      `DESCRIPTION:${t.details.icsDescription}`,
      `LOCATION:${t.details.icsLocation}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Birthday-Naming-Ceremony-Invitation.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    t.details.icsSummary
  )}&dates=20261222T123000Z/20261222T163000Z&details=${encodeURIComponent(
    t.details.icsDescription
  )}&location=${encodeURIComponent(t.details.icsLocation)}`;

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-gradient-to-b from-[#E2EDFF] via-[#F5F9FF] to-[#FFFFFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#0F3D8A]/25 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.18em] text-[#0F3D8A] shadow-sm">
            {t.details.eyebrow}
          </span>
          <h2 className="mt-4 font-mr-serif text-2xl sm:text-4xl font-bold text-[#082356]">
            {t.details.heading}
          </h2>
          <GoldenLotusDivider className="mt-3" />
        </div>

        {/* Live Countdown Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-10 max-w-2xl rounded-3xl border-2 border-[#E5C358] bg-royal-ribbon p-5 sm:p-7 text-center text-white ring-2 ring-white/80 shadow-[0_24px_55px_-14px_rgba(8,35,86,0.48)]"
        >
          {timeLeft.reached ? (
            <p className="font-mr-serif text-xl sm:text-2xl font-bold text-white">
              {t.details.countdownReached}
            </p>
          ) : (
            <>
              <p className="font-en-display text-[11px] uppercase tracking-[0.2em] text-[#DCEBFF]">
                {t.details.countdownTitle}
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
                {[
                  { key: 'days', label: t.details.countdownUnits.days, value: timeLeft.days },
                  { key: 'hours', label: t.details.countdownUnits.hours, value: timeLeft.hours },
                  { key: 'minutes', label: t.details.countdownUnits.minutes, value: timeLeft.minutes },
                  { key: 'seconds', label: t.details.countdownUnits.seconds, value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.key}
                    className="rounded-2xl border border-white/25 bg-white/10 py-3 backdrop-blur-sm"
                  >
                    <div className="font-en-display text-2xl sm:text-4xl font-bold text-white">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="mt-1 font-mr-sans text-xs text-[#DCEBFF]">{unit.label}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>

        {/* Three Illustrated Detail Cards: Animated Calendar, Luxury Watch, Venue Location */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {/* Card 1: Animated Calendar */}
          <TiltCard maxTilt={4} className="rounded-3xl">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="royal-double-frame flex h-full flex-col justify-between rounded-3xl bg-white p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-en-display text-xs uppercase tracking-[0.16em] text-[#0F3D8A]">
                  {t.details.calendarMonth}
                </span>
                <span className="rounded-full bg-[#0F3D8A] px-3 py-1 font-mr-sans text-xs font-semibold text-white">
                  {t.details.calendarDayBadge}
                </span>
              </div>

              <div className="mt-4 rounded-2xl border border-[#DCEBFF] bg-[#F5F9FF] p-3.5">
                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-[#0F3D8A]/75">
                  {t.details.weekdays.map((d, i) => (
                    <span key={i}>{d}</span>
                  ))}
                </div>
                <div className="mt-2 grid grid-cols-7 gap-1 text-center text-xs">
                  {DEC_2026_LEADING_BLANKS.map((blank) => (
                    <span key={`b-${blank}`} />
                  ))}
                  {DEC_2026_DAYS.map((day) => {
                    const isTarget = day === 22;
                    return (
                      <span
                        key={day}
                        className={`flex h-7 w-7 mx-auto items-center justify-center rounded-full font-medium ${
                          isTarget
                            ? 'bg-royal-ribbon text-white font-bold ring-2 ring-[#2568CC]/40 shadow-md'
                            : 'text-[#082356]/75'
                        }`}
                      >
                        {day}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 text-center">
              <h3 className="font-mr-serif text-xl font-bold text-[#082356]">
                {t.details.dateHeading}
              </h3>
              <p className="mt-0.5 font-en-editorial italic text-sm text-[#2568CC]">
                {t.details.dateSubheading}
              </p>
            </div>
          </motion.div>
          </TiltCard>

          {/* Card 2: Realistic Luxury Watch */}
          <TiltCard maxTilt={4} className="rounded-3xl">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="royal-double-frame flex h-full flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 text-center"
          >
            <div>
              <span className="font-en-display text-xs uppercase tracking-[0.18em] text-[#0F3D8A]">
                {t.details.watchTitle}
              </span>

              <LuxuryWatch />
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3.5 py-1 text-xs font-semibold text-[#0F3D8A]">
                <Clock className="h-3.5 w-3.5 text-[#1752B5]" />
                <span>{t.details.watchPill}</span>
              </div>
              <h3 className="mt-3 font-mr-serif text-xl font-bold text-[#082356]">
                {t.details.timeHeading}
              </h3>
              <p className="mt-0.5 font-en-editorial italic text-sm text-[#2568CC]">
                {t.details.timeSubheading}
              </p>
            </div>
          </motion.div>
          </TiltCard>

          {/* Card 3: Venue & Map / Calendar Buttons */}
          <TiltCard maxTilt={4} className="rounded-3xl">
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="royal-double-frame flex h-full flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 text-center"
          >
            <div>
              <span className="font-en-display text-xs uppercase tracking-[0.18em] text-[#0F3D8A]">
                {t.details.venueEyebrow}
              </span>

              <div className="mx-auto mt-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#0F3D8A]/20 bg-gradient-to-b from-[#0F3D8A] to-[#1752B5] shadow-lg">
                <MapPin className="h-11 w-11 text-white" />
              </div>

              <h3 className="mt-5 font-mr-serif text-xl sm:text-2xl font-bold leading-snug text-[#082356]">
                {t.details.venueLines[0]}
                <br />
                {t.details.venueLines[1]}
              </h3>
              <p className="mt-1 font-en-editorial italic text-sm text-[#2568CC]">
                {t.details.venueSubheading}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <MagneticButton
                href={INVITATION_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border-2 border-white bg-royal-ribbon px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg"
              >
                <Navigation className="h-4 w-4 text-[#DCEBFF]" />
                <span>{t.details.mapsBtn}</span>
              </MagneticButton>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0F3D8A]/25 bg-[#F4F8FF] px-3 py-2 text-xs font-semibold text-[#0F3D8A] transition hover:bg-[#0F3D8A] hover:text-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>{t.details.googleCalBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={downloadIcsFile}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#0F3D8A]/25 bg-white px-3 py-2 text-xs font-semibold text-[#0F3D8A] transition hover:bg-[#0F3D8A] hover:text-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>{t.details.icsBtn}</span>
                </button>
              </div>
            </div>
          </motion.div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};
