import 'i18next';
import type { Messages } from './locales/en';

// Typed keys: t('hero.eyebrow') autocompletes and typos fail the build.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: Messages };
  }
}
