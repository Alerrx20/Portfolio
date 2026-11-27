import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en } from './locales/en';
import { es } from './locales/es';

export const LANGUAGES = ['en', 'es'] as const;
export type Language = (typeof LANGUAGES)[number];

export const PORTFOLIO_YEAR = 2026;

const DEFAULT_LANGUAGE: Language = 'en';
const STORAGE_KEY = 'lang';

const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language);

/** Visitor's last choice, or English. Storage can be blocked: never throw. */
function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** Keeps <html lang> and the tab title in sync (screen readers, SEO). */
function syncDocument(language: string) {
  document.documentElement.lang = language;
  document.title = i18n.t('meta.title');
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    es: { translation: es },
  },
  lng: readStoredLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  interpolation: { escapeValue: false }, // React already escapes
});

syncDocument(i18n.language);

i18n.on('languageChanged', (language) => {
  syncDocument(language);
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Private mode or blocked storage: the choice just won't persist.
  }
});

export default i18n;
