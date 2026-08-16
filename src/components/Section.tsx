import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { fadeUp, staggerContainer, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

type SectionProps = {
  id: string;
  /** Rótulo curto exibido acima do título (ex.: "02 / stack") */
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  /** Remove o padding vertical padrão */
  bare?: boolean;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  bare = false,
}: SectionProps) {
  const headingId = title ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('relative outline-none', !bare && 'py-20 sm:py-28', className)}
    >
      <div className="container-page">
        {(eyebrow || title || description) && (
          <motion.header
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportEarly}
            className="mb-12 max-w-2xl sm:mb-16"
          >
            {eyebrow && (
              <motion.p
                variants={fadeUp}
                className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-accent/80"
              >
                <span aria-hidden className="h-px w-8 bg-accent/40" />
                {eyebrow}
              </motion.p>
            )}
            {title && (
              <motion.h2
                id={headingId}
                variants={fadeUp}
                className="text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl"
              >
                {title}
              </motion.h2>
            )}
            {description && (
              <motion.p
                variants={fadeUp}
                className="mt-4 text-pretty text-[15px] leading-relaxed text-ink-muted"
              >
                {description}
              </motion.p>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  );
}
