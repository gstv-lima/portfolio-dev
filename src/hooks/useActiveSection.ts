import { useEffect, useState } from 'react';

/**
 * Observa as seções da página e retorna o id da que está visível.
 * Usa IntersectionObserver — sem listeners de scroll por frame.
 */
export function useActiveSection(ids: string[], rootMargin = '-45% 0px -50% 0px'): string {
  const [active, setActive] = useState<string>(ids[0] ?? '');

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        // Se mais de uma seção cruzar a linha, prioriza a mais próxima do topo.
        const top = visible.reduce((closest, entry) =>
          entry.boundingClientRect.top < closest.boundingClientRect.top ? entry : closest,
        );
        setActive(top.target.id);
      },
      { rootMargin, threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, rootMargin]);

  return active;
}
