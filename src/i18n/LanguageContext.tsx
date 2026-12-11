import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { UI_STRINGS, type Language, type UiStrings } from './translations';

const STORAGE_KEY = 'portfolio-language';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: UiStrings;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'km' ? 'km' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(readStoredLanguage);

  useEffect(() => {
    // lang on <html> drives the Khmer typography rules in index.css
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be blocked (private mode); the choice just won't persist
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_STRINGS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}
