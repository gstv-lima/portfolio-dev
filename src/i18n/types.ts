/** Inglês é o idioma principal do site; português é a alternativa. */
export type Locale = 'en' | 'pt';

export const LOCALES: Locale[] = ['en', 'pt'];

export const DEFAULT_LOCALE: Locale = 'en';

/** Um texto em cada idioma. */
export type LocalizedText = Record<Locale, string>;

/** Uma lista de textos em cada idioma. */
export type LocalizedList = Record<Locale, string[]>;

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'pt';
}
