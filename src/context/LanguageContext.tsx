import { useEffect, useState } from 'react';
import { translations, type Language } from '../i18n/translations';
import { LanguageContext } from './language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('es');

  // Mantiene <html lang="..."> sincronizado (accesibilidad y SEO).
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang(prev => (prev === 'es' ? 'en' : 'es'));

  const t = (key: string): string => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
