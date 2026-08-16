import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { Building2, ChevronDown, Circle } from 'lucide-react';
import { useRef, useState } from 'react';
import { experiences, type Experience } from '@/data/experience';
import { useLocale } from '@/i18n/locale';
import { experienceSection } from '@/i18n/ui';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const lineOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  const [openId, setOpenId] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <motion.ol
      ref={containerRef}
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportEarly}
      className="relative space-y-4 pl-8 sm:pl-10"
    >
      {/* Trilho */}
      <div
        aria-hidden
        className="absolute bottom-2 left-[11px] top-2 w-px bg-hair/[0.13] sm:left-[15px]"
      />
      {/* Progresso do trilho conforme o scroll */}
      <motion.div
        aria-hidden
        style={{ scaleY, opacity: lineOpacity }}
        className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-accent via-accent/70 to-signal/40 sm:left-[15px]"
      />

      {experiences.map((experience) => (
        <TimelineItem
          key={experience.id}
          experience={experience}
          open={openId === experience.id}
          onToggle={() => setOpenId((id) => (id === experience.id ? null : experience.id))}
        />
      ))}
    </motion.ol>
  );
}

function TimelineItem({
  experience,
  open,
  onToggle,
}: {
  experience: Experience;
  open: boolean;
  onToggle: () => void;
}) {
  const { t, tList } = useLocale();
  const panelId = `exp-panel-${experience.id}`;
  const buttonId = `exp-button-${experience.id}`;

  return (
    <motion.li variants={fadeUp} className="relative">
      {/* Marcador */}
      <span
        aria-hidden
        className={cn(
          'absolute -left-[36px] top-1 grid h-[23px] w-[23px] place-items-center rounded-full border transition-colors duration-300',
          open || experience.current
            ? 'border-accent/40 bg-accent/[0.12]'
            : 'border-hair/[0.10] bg-base-900',
        )}
      >
        {experience.current ? (
          <span className="relative grid place-items-center">
            <motion.span
              className="absolute h-2 w-2 rounded-full bg-accent/50"
              animate={{ scale: [1, 2.6, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
            />
            <span className="relative h-2 w-2 rounded-full bg-accent" />
          </span>
        ) : (
          <Circle
            size={8}
            className={cn('transition-colors', open ? 'text-accent' : 'text-ink-faint')}
            fill="currentColor"
          />
        )}
      </span>

      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className={cn(
          'overflow-hidden rounded-xl border glass shadow-card transition-colors duration-300',
          open ? 'border-accent/25' : 'border-hair/[0.07] hover:border-hair/[0.14]',
        )}
      >
        <h3>
          <button
            id={buttonId}
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex w-full items-start gap-4 p-5 text-left"
          >
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-faint">
                  {t(experience.period)}
                </span>
                {experience.current && (
                  <span className="rounded-full border border-accent/25 bg-accent/[0.10] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-soft">
                    {t(experienceSection.current)}
                  </span>
                )}
              </div>

              <p className="text-base font-semibold tracking-tight text-ink sm:text-[17px]">
                {t(experience.role)}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-ink-muted">
                <Building2 size={13} aria-hidden className="text-ink-faint" />
                {experience.company}
              </p>
              <p className="mt-3 text-pretty text-[13.5px] leading-relaxed text-ink-muted">
                {t(experience.summary)}
              </p>
            </div>

            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border transition-colors',
                open
                  ? 'border-accent/30 bg-accent/[0.10] text-accent'
                  : 'border-hair/[0.07] bg-hair/[0.03] text-ink-muted',
              )}
            >
              <ChevronDown size={15} aria-hidden />
            </motion.span>
          </button>
        </h3>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-hair/[0.07] px-5 py-5">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {tList(experience.highlights).map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i, duration: 0.3 }}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-muted"
                    >
                      <span
                        aria-hidden
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent/60"
                      />
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hair/[0.06] pt-4">
                  {tList(experience.tags).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-hair/[0.07] bg-hair/[0.03] px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.li>
  );
}
