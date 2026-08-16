import { motion } from 'motion/react';
import { Architecture } from '@/components/Architecture';
import { Section } from '@/components/Section';
import { workPrinciples } from '@/data/architecture';
import { useLocale } from '@/i18n/locale';
import { architectureSection } from '@/i18n/ui';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';

export function HowIWork() {
  const { t } = useLocale();

  return (
    <Section
      id="arquitetura"
      eyebrow={t(architectureSection.eyebrow)}
      title={t(architectureSection.title)}
      description={t(architectureSection.description)}
    >
      <Architecture />

      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {workPrinciples.map((principle, index) => (
          <motion.li
            key={principle.title.en}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-xl border border-hair/[0.07] bg-hair/[0.02] p-5 transition-colors duration-300 hover:border-hair/[0.14]"
          >
            <span
              aria-hidden
              className="font-mono text-[10.5px] tracking-widest text-accent/50"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-2 text-[14px] font-semibold tracking-tight text-ink">
              {t(principle.title)}
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">
              {t(principle.body)}
            </p>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gradient-to-r from-accent/50 to-transparent transition-transform duration-500 ease-smooth group-hover:scale-x-100"
              style={{ transformOrigin: 'left' }}
            />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
