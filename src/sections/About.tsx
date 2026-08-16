import { motion } from 'motion/react';
import { Bug, Boxes, ServerCog, Workflow } from 'lucide-react';
import { GlassCard } from '@/components/GlassCard';
import { Section } from '@/components/Section';
import { profile } from '@/data/site';
import { useLocale } from '@/i18n/locale';
import { about } from '@/i18n/ui';
import type { LocalizedText } from '@/i18n/types';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';

const pillars: { icon: typeof ServerCog; title: LocalizedText; body: LocalizedText }[] = [
  {
    icon: ServerCog,
    title: { en: 'Backend development', pt: 'Desenvolvimento backend' },
    body: {
      en: 'Python applications with FastAPI and Flask, exposing REST APIs and integrating systems.',
      pt: 'Aplicações em Python com FastAPI e Flask, expondo APIs REST e integrando sistemas.',
    },
  },
  {
    icon: Boxes,
    title: { en: 'Microservices', pt: 'Microserviços' },
    body: {
      en: 'Architectures with independent services and communication between systems.',
      pt: 'Arquiteturas com serviços independentes e comunicação entre sistemas.',
    },
  },
  {
    icon: Bug,
    title: { en: 'Troubleshooting', pt: 'Troubleshooting' },
    body: {
      en: 'Production debugging, log analysis and incident diagnosis in Linux environments.',
      pt: 'Debugging em produção, análise de logs e diagnóstico de incidentes em ambientes Linux.',
    },
  },
  {
    icon: Workflow,
    title: { en: 'Operations and delivery', pt: 'Operação e entrega' },
    body: {
      en: 'Docker, Git/GitLab, CI/CD and application monitoring as part of the workflow.',
      pt: 'Docker, Git/GitLab, CI/CD e monitoramento de aplicações como parte do fluxo de trabalho.',
    },
  },
];

export function About() {
  const { t } = useLocale();

  return (
    <Section
      id="sobre"
      eyebrow={t(about.eyebrow)}
      title={t(about.title)}
      description={t(about.description)}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportEarly}
        >
          <motion.blockquote
            variants={fadeUp}
            className="relative rounded-xl border border-hair/[0.07] glass p-6 shadow-card"
          >
            <span
              aria-hidden
              className="absolute left-0 top-6 h-12 w-px bg-gradient-to-b from-accent to-transparent"
            />
            <p className="text-pretty text-[14.5px] leading-[1.75] text-ink-muted">
              {t(profile.summary)}
            </p>
          </motion.blockquote>

          <motion.dl
            variants={stagger(0.08)}
            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            <Stat label={t(about.statFocus)} value={t(about.statFocusValue)} />
            <Stat label={t(about.statBase)} value={t(about.statBaseValue)} />
            <Stat label={t(about.statLanguages)} value={t(about.statLanguagesValue)} />
          </motion.dl>
        </motion.div>

        <motion.ul
          variants={stagger(0.09)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportEarly}
          className="grid gap-3 sm:grid-cols-2"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <motion.li key={pillar.title.en} variants={fadeUp} className="list-none">
                <GlassCard className="h-full">
                  <div className="p-5">
                    <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors duration-300 group-hover:border-accent/25 group-hover:bg-accent/[0.10] group-hover:text-accent">
                      <Icon size={17} strokeWidth={1.8} aria-hidden />
                    </span>
                    <h3 className="text-[14px] font-semibold tracking-tight text-ink">
                      {t(pillar.title)}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">
                      {t(pillar.body)}
                    </p>
                  </div>
                </GlassCard>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </Section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      variants={fadeUp}
      className="rounded-lg border border-hair/[0.07] bg-hair/[0.02] px-4 py-3"
    >
      <dt className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-faint">
        {label}
      </dt>
      <dd className="mt-1 text-[14px] font-medium tracking-tight text-ink">{value}</dd>
    </motion.div>
  );
}
