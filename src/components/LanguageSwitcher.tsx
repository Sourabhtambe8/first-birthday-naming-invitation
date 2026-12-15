import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageProvider';
import { Language } from '../i18n/translations';

const OPTIONS: { code: Language; label: string; ariaLabel: string }[] = [
  { code: 'mr', label: 'मराठी', ariaLabel: 'Switch language to Marathi' },
  { code: 'en', label: 'English', ariaLabel: 'Switch language to English' },
];

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="relative inline-flex items-center rounded-full border border-[#7EC0FF]/70 bg-white/95 p-0.5 shadow-[0_8px_22px_rgba(22,85,188,0.14)] backdrop-blur-md"
    >
      {OPTIONS.map((opt) => {
        const isActive = language === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLanguage(opt.code)}
            aria-pressed={isActive}
            aria-label={opt.ariaLabel}
            className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-semibold transition-colors duration-200 select-none ${
              opt.code === 'mr' ? 'font-mr-sans' : 'font-sans'
            } ${isActive ? 'text-white' : 'text-[#0F4094] hover:text-[#1E6AE0]'}`}
          >
            {isActive && (
              <motion.span
                layoutId="activeLanguagePill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-royal-ribbon shadow-sm"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
