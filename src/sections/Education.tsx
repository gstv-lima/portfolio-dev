import { motion } from 'motion/react';
import { GraduationCap, Languages } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import { Section } from '@/components/Section';
import { education, languages } from '@/data/education';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';

export function Education() {
  return (
    <Section id="formacao" eyebrow="06 / base" title="Formação e idiomas">
      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="grid gap-4 lg:grid-cols-2"
      >
        <motion.div variants={fadeUp}>
          <GlassCard className="h-full">
            <div className="p-6">
              <p className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
                <GraduationCap size={14} className="text-accent" aria-hidden />
                Formação
              </p>

              <ul className="space-y-4">
                {education.map((item) => (
                  <li key={item.degree} className="border-l border-white/[0.09] pl-4">
                    <p className="text-[15px] font-semibold tracking-tight text-ink">
                      {item.degree}
                    </p>
                    <p className="mt-0.5 text-[13px] text-ink-muted">{item.institution}</p>
                    <p className="mt-1 font-mono text-[11.5px] uppercase tracking-[0.12em] text-ink-faint">
                      {item.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div variants={fadeUp}>
          <GlassCard className="h-full">
            <div className="p-6">
              <p className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
                <Languages size={14} className="text-accent" aria-hidden />
                Idiomas
              </p>

              <ul className="space-y-5">
                {languages.map((language, index) => (
                  <li key={language.name}>
                    <div className="mb-2 flex items-baseline justify-between gap-3">
                      <span className="text-[14px] font-medium tracking-tight text-ink">
                        {language.name}
                      </span>
                      <span className="font-mono text-[11.5px] text-ink-muted">
                        {language.level}
                      </span>
                    </div>
                    <div
                      className="h-1 overflow-hidden rounded-full bg-white/[0.06]"
                      role="presentation"
                    >
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: language.proficiency / 100 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + index * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-signal/70"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </Section>
  );
}
