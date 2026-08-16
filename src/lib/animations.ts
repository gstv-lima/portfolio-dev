import type { Transition, Variants } from 'motion/react';

/**
 * Variantes reutilizáveis do Motion.
 * Todas animam apenas `opacity` e `transform` para manter a composição na GPU.
 */

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const baseTransition: Transition = {
  duration: 0.6,
  ease: EASE_SMOOTH,
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -14 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

/** Container com stagger. Use `stagger(0.08)` para ajustar o intervalo. */
export const stagger = (staggerChildren = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

export const staggerContainer = stagger();

/** Preset padrão de viewport para revelar seções durante o scroll. */
export const viewportOnce = { once: true, amount: 0.2 } as const;
export const viewportEarly = { once: true, amount: 0.12 } as const;

/** Feedback tátil padrão dos elementos interativos. */
export const tapScale = { scale: 0.97 };
export const hoverScale = { scale: 1.03 };
