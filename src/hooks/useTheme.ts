import { useCallback, useEffect, useState } from 'react';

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

/**
 * Lê o tema já aplicado pelo script inline do index.html.
 * Isso evita divergência entre o primeiro paint e o primeiro render do React.
 */
function readAppliedTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  const applied = document.documentElement.getAttribute('data-theme');
  return isTheme(applied) ? applied : 'dark';
}

/**
 * Tema com persistência em localStorage.
 * Sem escolha salva, segue a preferência do sistema e continua acompanhando
 * mudanças dela até que o visitante escolha manualmente.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(readAppliedTheme);

  // Aplica no documento sempre que mudar
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLOR[theme]);
  }, [theme]);

  // Acompanha o sistema enquanto não houver escolha explícita
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: light)');

    const onChange = (event: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(STORAGE_KEY);
      } catch {
        // localStorage bloqueado — segue a preferência do sistema.
      }
      if (isTheme(stored)) return;
      setThemeState(event.matches ? 'light' : 'dark');
    };

    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Persistência indisponível — a troca vale só para esta sessão.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Persistência indisponível — a troca vale só para esta sessão.
      }
      return next;
    });
  }, []);

  return { theme, setTheme, toggleTheme };
}
