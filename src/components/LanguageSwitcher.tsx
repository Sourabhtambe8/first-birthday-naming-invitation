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
      className="relative inline-flex items-center rounded-full border border-[#D6B477]/55 bg-[#FFFDF8]/95 p-0.5 shadow-[0_6px_18px_rgba(73,52,61,0.08)] backdrop-blur-md"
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
            className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-medium transition-colors duration-200 select-none ${
              opt.code === 'mr' ? 'font-mr' : 'font-body'
            } ${isActive ? 'text-[#49343D] font-semibold' : 'text-[#806D75] hover:text-[#49343D]'}`}
          >
            {isActive && (
              <motion.span
                layoutId="activeLanguagePill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#F6DCE5] border border-[#D6B477]/45 shadow-sm"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
