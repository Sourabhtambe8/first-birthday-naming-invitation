import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Language, TRANSLATIONS, TranslationDictionary } from './translations';

const STORAGE_KEY = 'invitation_preferred_language';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationDictionary;
  isSwitching: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'mr';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'mr') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return 'mr';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = TRANSLATIONS[language].meta.pageTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  const setLanguage = useCallback(
    (next: Language) => {
      if (next === language) return;
      const savedScrollY = window.scrollY;
      setIsSwitching(true);
      setLanguageState(next);

      window.requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - savedScrollY) > 1) {
          window.scrollTo({ top: savedScrollY, behavior: 'auto' });
        }
      });

      window.setTimeout(() => {
        setIsSwitching(false);
      }, 240);
    },
    [language]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'mr' ? 'en' : 'mr');
  }, [language, setLanguage]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: TRANSLATIONS[language],
      isSwitching,
    }),
    [language, setLanguage, toggleLanguage, isSwitching]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
