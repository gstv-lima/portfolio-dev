import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'theme';

/** Cor da barra do navegador em cada tema (deve acompanhar --bg-950). */
const THEME_COLOR: Record<Theme, string> = {
  dark: '#06080b',
  light: '#eef1f5',
};

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

function readStored(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

/**
 * Lê o tema já aplicado pelo script inline do index.html.
 * Isso evita divergência entre o primeiro paint e o primeiro render do React.
 */
function readApplied(): Theme {
  if (typeof document === 'undefined') return 'dark';
  const applied = document.documentElement.getAttribute('data-theme');
  return isTheme(applied) ? applied : 'dark';
}

/**
 * Store de tema em nível de módulo.
 *
 * Precisa ser compartilhada: mais de um componente lê o tema (o botão de troca
 * e o fundo animado do hero). Com `useState` por componente cada um teria a sua
 * própria cópia e só o que disparou a troca seria atualizado.
 */
let current: Theme = readApplied();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Theme {
  return current;
}

/** Sem SSR neste projeto; presente apenas para satisfazer o contrato do hook. */
function getServerSnapshot(): Theme {
  return 'dark';
}

function apply(theme: Theme) {
  if (current === theme) return;
  current = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', THEME_COLOR[theme]);
  emit();
}

/** Troca o tema e persiste a escolha. */
export function setTheme(theme: Theme) {
  apply(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Persistência indisponível — a troca vale só para esta sessão.
  }
}

export function toggleTheme() {
  setTheme(current === 'dark' ? 'light' : 'dark');
}

// Acompanha o sistema enquanto não houver escolha explícita salva.
if (typeof window !== 'undefined') {
  const mql = window.matchMedia('(prefers-color-scheme: light)');
  mql.addEventListener('change', (event) => {
    if (readStored()) return;
    apply(event.matches ? 'light' : 'dark');
  });
}

/** Somente leitura — para componentes que apenas reagem ao tema. */
export function useThemeValue(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Leitura + controle. */
export function useTheme() {
  const theme = useThemeValue();
  return {
    theme,
    setTheme: useCallback((next: Theme) => setTheme(next), []),
    toggleTheme: useCallback(() => toggleTheme(), []),
  };
}
