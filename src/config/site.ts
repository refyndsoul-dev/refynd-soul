export const SITE_CONFIG = {
  brandName: 'Refynd Soul',
  contactEmail: 'refyndsoul@gmail.com',
  copyrightYear: 2026,
  placeRequestEndpoint:
    'https://script.google.com/macros/s/AKfycbyJsNdvsPp0pKwAYmC7WsawUFem4E_mUVsnLvH7-sG6DSRAcS6T-kw7XvC_-JNqAa1j/exec',
  requestTimeoutMs: 15000,
  ipCountryEndpoint: 'https://api.country.is/',
  ipLookupTimeoutMs: 1800,
  languageStorageKey: 'refynd_soul_lang',
  maxFieldLengths: {
    name: 120,
    email: 180,
    note: 2000,
  },
} as const;

export const DACH_TIMEZONES = new Set([
  'Europe/Berlin',
  'Europe/Vienna',
  'Europe/Zurich',
  'Europe/Busingen',
  'Europe/Vaduz',
  'Europe/Luxembourg',
]);

export const DACH_COUNTRIES = new Set(['DE', 'AT', 'CH', 'LI']);
