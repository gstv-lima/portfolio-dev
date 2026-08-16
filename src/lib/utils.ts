/** Concatena classes condicionalmente sem dependências extras. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** Scroll suave até uma seção, respeitando prefers-reduced-motion. */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({
    behavior: prefersReduced ? 'auto' : 'smooth',
    block: 'start',
  });

  // Move o foco para a seção para manter a navegação por teclado coerente.
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
