// src/lib/i18n/config.ts

// All 15 supported languages
export const locales = [
  // Original 5
  'en',
  'es',
  'fr',
  'de',
  'nl',
  // New 10
  'it', // Italian
  'pt', // Portuguese
  'ru', // Russian
  'zh', // Chinese
  'ja', // Japanese
  'ko', // Korean
  'ar', // Arabic (RTL)
  'hi', // Hindi
  'tr', // Turkish
  'pl', // Polish
] as const;

export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

// RTL (Right-to-Left) languages
export const rtlLocales = ['ar'] as const;
export type RTLLocale = (typeof rtlLocales)[number];

// Check if a locale is RTL
export const isRTL = (locale: string): boolean =>
  rtlLocales.includes(locale as RTLLocale);

// Locale metadata
export interface LocaleInfo {
  code: Locale;
  name: string;
  region: string;
  dir: 'ltr' | 'rtl';
  flag: string;
}

export const localeInfo: Record<Locale, LocaleInfo> = {
  en: { code: 'en', name: 'English', region: 'US', dir: 'ltr', flag: '🇺🇸' },
  es: { code: 'es', name: 'Español', region: 'ES', dir: 'ltr', flag: '🇪🇸' },
  fr: { code: 'fr', name: 'Français', region: 'FR', dir: 'ltr', flag: '🇫🇷' },
  de: { code: 'de', name: 'Deutsch', region: 'DE', dir: 'ltr', flag: '🇩🇪' },
  nl: { code: 'nl', name: 'Nederlands', region: 'NL', dir: 'ltr', flag: '🇳🇱' },
  it: { code: 'it', name: 'Italiano', region: 'IT', dir: 'ltr', flag: '🇮🇹' },
  pt: { code: 'pt', name: 'Português', region: 'PT', dir: 'ltr', flag: '🇵🇹' },
  ru: { code: 'ru', name: 'Русский', region: 'RU', dir: 'ltr', flag: '🇷🇺' },
  zh: { code: 'zh', name: '中文', region: 'CN', dir: 'ltr', flag: '🇨🇳' },
  ja: { code: 'ja', name: '日本語', region: 'JP', dir: 'ltr', flag: '🇯🇵' },
  ko: { code: 'ko', name: '한국어', region: 'KR', dir: 'ltr', flag: '🇰🇷' },
  ar: { code: 'ar', name: 'العربية', region: 'SA', dir: 'rtl', flag: '🇸🇦' },
  hi: { code: 'hi', name: 'हिन्दी', region: 'IN', dir: 'ltr', flag: '🇮🇳' },
  tr: { code: 'tr', name: 'Türkçe', region: 'TR', dir: 'ltr', flag: '🇹🇷' },
  pl: { code: 'pl', name: 'Polski', region: 'PL', dir: 'ltr', flag: '🇵🇱' },
};

// Get locale info
export const getLocaleInfo = (locale: string): LocaleInfo => {
  return localeInfo[locale as Locale] || localeInfo[defaultLocale];
};

// Get all locale options for dropdowns
export const getAllLocales = (): LocaleInfo[] => {
  return Object.values(localeInfo);
};

// Validate locale
export const isValidLocale = (locale: string): locale is Locale => {
  return locales.includes(locale as Locale);
};
