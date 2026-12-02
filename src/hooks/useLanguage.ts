import {useCallback, useEffect, useRef, useState} from 'react';
import {SITE_CONFIG} from '../config/site';
import type {Language} from '../i18n/translations';
import {
  detectLanguageFromIpCountry,
  detectLanguageFromTimezone,
  getSavedLanguage,
  saveLanguagePreference,
} from '../services/languageService';

export function useLanguage() {
  const manualOverrideRef = useRef<boolean>(getSavedLanguage() !== null);
  const [language, setLanguage] = useState<Language>(
    () => getSavedLanguage() ?? detectLanguageFromTimezone(),
  );

  useEffect(() => {
    if (manualOverrideRef.current) return;

    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      SITE_CONFIG.ipLookupTimeoutMs,
    );

    detectLanguageFromIpCountry(controller.signal).then((detected) => {
      window.clearTimeout(timeoutId);
      if (detected && !manualOverrideRef.current) {
        setLanguage(detected);
      }
    });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const changeLanguage = useCallback((nextLang: Language) => {
    manualOverrideRef.current = true;
    saveLanguagePreference(nextLang);
    setLanguage(nextLang);
  }, []);

  return {language, changeLanguage};
}
