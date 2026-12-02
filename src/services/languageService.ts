import {
  DACH_COUNTRIES,
  DACH_TIMEZONES,
  SITE_CONFIG,
} from '../config/site';
import type {Language} from '../i18n/translations';

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'de' || value === 'en';
}

export function getSavedLanguage(): Language | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (isSupportedLanguage(urlLang)) {
      return urlLang;
    }
    const stored = window.localStorage.getItem(SITE_CONFIG.languageStorageKey);
    if (isSupportedLanguage(stored)) {
      return stored;
    }
  } catch {
    return null;
  }
  return null;
}

export function saveLanguagePreference(lang: Language): void {
  try {
    window.localStorage.setItem(SITE_CONFIG.languageStorageKey, lang);
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function detectLanguageFromTimezone(): Language {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz || tz === 'UTC' || tz === 'Etc/UTC' || tz === 'GMT') {
      return 'de';
    }
    if (DACH_TIMEZONES.has(tz)) {
      return 'de';
    }
    if (tz.includes('/')) {
      return 'en';
    }
  } catch {
    return 'de';
  }
  return 'de';
}

export async function detectLanguageFromIpCountry(
  signal: AbortSignal,
): Promise<Language | null> {
  try {
    const response = await fetch(SITE_CONFIG.ipCountryEndpoint, {
      signal,
      referrerPolicy: 'no-referrer',
    });
    if (!response.ok) return null;
    const data = (await response.json()) as {country?: unknown};
    if (typeof data?.country !== 'string' || !/^[a-zA-Z]{2}$/.test(data.country)) {
      return null;
    }
    return DACH_COUNTRIES.has(data.country.toUpperCase()) ? 'de' : 'en';
  } catch {
    return null;
  }
}
