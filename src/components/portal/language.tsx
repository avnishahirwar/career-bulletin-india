import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
type Language = 'en' | 'hi';
const LanguageContext = createContext<{ language: Language; toggle: () => void; t: (en: string, hi: string) => string }>({ language: 'en', toggle: () => {}, t: (en) => en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return <LanguageContext.Provider value={{ language, toggle: () => setLanguage(current => current === 'en' ? 'hi' : 'en'), t: (en, hi) => language === 'en' ? en : hi }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);