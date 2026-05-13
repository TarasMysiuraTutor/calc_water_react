import { createContext, useState, useCallback, useEffect } from 'react';
import { detectLang, saveLang, t } from '../utils/i18n';

export const I18nContext = createContext();

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => detectLang());

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t('meta.title', lang);
  }, [lang]);

  const setLang = useCallback((newLang) => {
    setLangState(newLang);
    saveLang(newLang);
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang }}>
      {children}
    </I18nContext.Provider>
  );
}
