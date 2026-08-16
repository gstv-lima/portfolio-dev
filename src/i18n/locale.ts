import { useCallback, useSyncExternalStore } from 'react';
import {
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
  type LocalizedList,
  type LocalizedText,
} from '@/i18n/types';
import { meta } from '@/i18n/ui';

const STORAGE_KEY = 'locale';

function readStored(): Locale | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

/** Lê o idioma já aplicado pelo script inline do index.html. */
function readApplied(): Locale {
  if (typeof document === 'undefined') return DEFAULT_LOCALE;
  const applied = document.documentElement.lang;
  return isLocale(applied) ? applied : DEFAULT_LOCALE;
}

/**
 * Store de idioma em nível de módulo — mesmo padrão da store de tema.
 * Precisa ser compartilhada porque praticamente todo componente lê o idioma.
 */
let current: Locale = readApplied();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  return current;
}

function getServerSnapshot(): Locale {
  return DEFAULT_LOCALE;
}

function apply(locale: Locale) {
  if (current === locale) return;
  current = locale;

  document.documentElement.lang = locale;
  document.title = meta.title[locale];
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', meta.description[locale]);

  listeners.forEach((listener) => listener());
}

export function setLocale(locale: Locale) {
  apply(locale);
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Persistência indisponível — a troca vale só para esta sessão.
  }
}

export function toggleLocale() {
  setLocale(current === 'en' ? 'pt' : 'en');
}

/** Resolve um texto localizado fora de componentes React. */
export function translate(value: LocalizedText): string {
  return value[current];
}

/** Somente leitura. */
export function useLocaleValue(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Idioma atual + helpers de tradução.
 *
 * `t` resolve textos e `tList` resolve listas:
 *   const { t } = useLocale();
 *   t({ en: 'Contact', pt: 'Contato' })
 */
export function useLocale() {
  const locale = useLocaleValue();

  return {
    locale,
    t: useCallback((value: LocalizedText) => value[locale], [locale]),
    tList: useCallback((value: LocalizedList) => value[locale], [locale]),
    setLocale: useCallback((next: Locale) => setLocale(next), []),
    toggleLocale: useCallback(() => toggleLocale(), []),
  };
}

export { readStored as readStoredLocale };
