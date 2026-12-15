import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { GoldenLotusDivider } from '../components/BotanicalOrnament';
import { MagneticButton } from '../components/MagneticButton';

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

function downloadIcsFile(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Birthday & Naming Ceremony Invitation//MR',
    'BEGIN:VEVENT',
    'UID:first-birthday-naming-20261222@jadhavfamily',
    'DTSTAMP:20261215T073000Z',
    'DTSTART;TZID=Asia/Kolkata:20261222T180000',
    'DTEND;TZID=Asia/Kolkata:20261222T220000',
    `SUMMARY:${INVITATION_DATA.eventTitle}`,
    `DESCRIPTION:${INVITATION_DATA.invitationVerse}`,
    `LOCATION:${INVITATION_DATA.venueFullMr}`,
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
}

const GOOGLE_CALENDAR_URL = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  INVITATION_DATA.eventTitle
)}&dates=20261222T123000Z/20261222T163000Z&details=${encodeURIComponent(
  INVITATION_DATA.invitationVerse
)}&location=${encodeURIComponent(INVITATION_DATA.venueFullEn)}`;

const DEC_2026_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
// Dec 1, 2026 is Tuesday (index 2 in Sun..Sat)
const DEC_2026_LEADING_BLANKS = [0, 1];

export const EventDetailsScene: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-gradient-to-b from-[#E2EDFF] via-[#F5F9FF] to-[#FFFFFF] py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#0F3D8A]/25 bg-white px-4 py-1 font-en-display text-[11px] uppercase tracking-[0.22em] text-[#0F3D8A] shadow-sm">
            A Day to Remember
          </span>
          <h2 className="mt-4 font-mr-serif text-2xl sm:text-4xl font-bold text-[#082356]">
            मंगल सोहळ्याची वेळ आणि ठिकाण
          </h2>
          <GoldenLotusDivider className="mt-3" />
        </div>

        {/* Live Countdown Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto mt-10 max-w-2xl rounded-3xl border-2 border-white bg-royal-ribbon p-5 sm:p-7 text-center text-white ring-2 ring-[#0F3D8A]/25 shadow-[0_24px_55px_-14px_rgba(8,35,86,0.48)]"
        >
          {timeLeft.reached ? (
            <p className="font-mr-serif text-xl sm:text-2xl font-bold text-white">
              आजचा मंगल सोहळा! आपल्या स्वागतासाठी आम्ही सज्ज आहोत.
            </p>
          ) : (
            <>
              <p className="font-en-display text-[11px] uppercase tracking-[0.24em] text-[#DCEBFF]">
                Countdown to the Celebration
              </p>
              <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-4">
                {[
                  { label: 'दिवस', value: timeLeft.days },
                  { label: 'तास', value: timeLeft.hours },
                  { label: 'मिनिटे', value: timeLeft.minutes },
                  { label: 'सेकंद', value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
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

        {/* Three Illustrated Detail Cards: Animated Calendar, Animated Clock, Venue Location */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {/* Card 1: Animated Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="royal-double-frame flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-en-display text-xs uppercase tracking-[0.2em] text-[#0F3D8A]">
                  December 2026
                </span>
                <span className="rounded-full bg-[#0F3D8A] px-3 py-1 font-mr-sans text-xs font-semibold text-white">
                  मंगळवार
                </span>
              </div>

              {/* Mini Calendar Grid highlighting 22 Dec 2026 */}
              <div className="mt-4 rounded-2xl border border-[#DCEBFF] bg-[#F5F9FF] p-3.5">
                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-[#0F3D8A]/70">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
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
                {INVITATION_DATA.dateMr}
              </h3>
              <p className="mt-0.5 font-en-editorial italic text-sm text-[#2568CC]">
                {INVITATION_DATA.dateEn}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Animated Clock */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="royal-double-frame flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 text-center"
          >
            <div>
              <span className="font-en-display text-xs uppercase tracking-[0.2em] text-[#0F3D8A]">
                Evening Celebration
              </span>

              {/* Animated Luxury Royal Blue & White Clock SVG */}
              <div className="mx-auto mt-6 flex h-36 w-36 items-center justify-center rounded-full border-4 border-[#0F3D8A]/25 bg-gradient-to-b from-[#EEF5FF] to-white shadow-inner">
                <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" stroke="#0F3D8A" strokeWidth="2.2" fill="none" />
                  <circle cx="50" cy="50" r="39" stroke="#5B97F2" strokeWidth="1" strokeDasharray="2 4" fill="none" />
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                    <line
                      key={deg}
                      x1="50"
                      y1="10"
                      x2="50"
                      y2="14"
                      stroke="#0F3D8A"
                      strokeWidth="1.8"
                      transform={`rotate(${deg} 50 50)`}
                    />
                  ))}
                  {/* Hour hand pointing to 6 */}
                  <line x1="50" y1="50" x2="50" y2="74" stroke="#082356" strokeWidth="3.2" strokeLinecap="round" />
                  {/* Sweeping minute hand */}
                  <motion.line
                    x1="50"
                    y1="50"
                    x2="50"
                    y2="18"
                    stroke="#2568CC"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{ originX: '50px', originY: '50px' }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                  />
                  <circle cx="50" cy="50" r="3.5" fill="#0F3D8A" />
                </svg>
              </div>
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3.5 py-1 text-xs font-semibold text-[#0F3D8A]">
                <Clock className="h-3.5 w-3.5 text-[#1752B5]" />
                <span>स्नेहभोजन व आनंद सोहळा</span>
              </div>
              <h3 className="mt-3 font-mr-serif text-xl font-bold text-[#082356]">
                {INVITATION_DATA.timeMr}
              </h3>
              <p className="mt-0.5 font-en-editorial italic text-sm text-[#2568CC]">
                {INVITATION_DATA.timeEn}
              </p>
            </div>
          </motion.div>

          {/* Card 3: Venue & Map / Calendar Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="royal-double-frame flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-7 text-center"
          >
            <div>
              <span className="font-en-display text-xs uppercase tracking-[0.2em] text-[#0F3D8A]">
                Venue & Directions
              </span>

              <div className="mx-auto mt-5 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#0F3D8A]/20 bg-gradient-to-b from-[#0F3D8A] to-[#1752B5] shadow-lg">
                <MapPin className="h-11 w-11 text-white" />
              </div>

              <h3 className="mt-5 font-mr-serif text-xl sm:text-2xl font-bold leading-snug text-[#082356]">
                {INVITATION_DATA.venueLinesMr[0]}
                <br />
                {INVITATION_DATA.venueLinesMr[1]}
              </h3>
              <p className="mt-1 font-en-editorial italic text-sm text-[#2568CC]">
                {INVITATION_DATA.venueFullEn}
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
                <span>Google Maps दिशा पहा</span>
              </MagneticButton>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0F3D8A]/25 bg-[#F4F8FF] px-3 py-2 text-xs font-semibold text-[#0F3D8A] transition hover:bg-[#0F3D8A] hover:text-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>Google Cal</span>
                </a>
                <button
                  type="button"
                  onClick={downloadIcsFile}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#0F3D8A]/25 bg-white px-3 py-2 text-xs font-semibold text-[#0F3D8A] transition hover:bg-[#0F3D8A] hover:text-white"
                >
                  <CalendarPlus className="h-3.5 w-3.5" />
                  <span>Add (.ics)</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
