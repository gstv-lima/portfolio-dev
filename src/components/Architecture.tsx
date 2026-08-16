import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { useState } from 'react';
import { architectureNodes } from '@/data/architecture';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { useLocale } from '@/i18n/locale';
import { architectureSection } from '@/i18n/ui';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

/**
 * Fluxo de uma requisição pelas camadas com que trabalho.
 * Os conectores animam um "pacote" descendo, representando o tráfego.
 */
export function Architecture() {
  const [activeId, setActiveId] = useState<string>(architectureNodes[1]?.id ?? '');
  const reducedMotion = usePrefersReducedMotion();
  const { t } = useLocale();
  const active = architectureNodes.find((node) => node.id === activeId);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-14">
      <motion.ul
        variants={stagger(0.09)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="relative"
        aria-label={t(architectureSection.layersLabel)}
      >
        {architectureNodes.map((node, index) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;
          const isLast = index === architectureNodes.length - 1;

          return (
            <motion.li key={node.id} variants={fadeUp}>
              <motion.button
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                aria-pressed={isActive}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                className={cn(
                  'flex w-full items-center gap-4 rounded-xl border glass px-4 py-3.5 text-left shadow-card',
                  'transition-colors duration-300 ease-smooth',
                  isActive
                    ? 'border-accent/30 bg-accent/[0.05]'
                    : 'border-hair/[0.07] hover:border-hair/[0.15]',
                )}
              >
                <span
                  className={cn(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-lg border transition-colors duration-300',
                    isActive
                      ? 'border-accent/30 bg-accent/[0.12] text-accent'
                      : 'border-hair/[0.07] bg-hair/[0.03] text-ink-muted',
                  )}
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate font-mono text-[14px] font-medium tracking-tight text-ink">
                    {node.label}
                  </span>
                  <span className="block truncate text-[12px] text-ink-faint">
                    {t(node.caption)}
                  </span>
                </span>

                <span
                  aria-hidden
                  className={cn(
                    'font-mono text-[10.5px] tabular-nums transition-colors',
                    isActive ? 'text-accent/70' : 'text-ink-faint/60',
                  )}
                >
                  {String(index).padStart(2, '0')}
                </span>
              </motion.button>

              {!isLast && <Connector index={index} reducedMotion={reducedMotion} />}
            </motion.li>
          );
        })}
      </motion.ul>

      {/* Detalhe da camada selecionada */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-xl border border-hair/[0.07] glass p-5 shadow-card sm:p-6">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
            {t(architectureSection.selectedLayer)}
          </p>

          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-mono text-lg font-semibold tracking-tight text-ink">
                  {active.label}
                </h3>
                <p className="mt-1 text-[12.5px] text-accent/80">{t(active.caption)}</p>
                <p className="mt-4 text-pretty text-[14px] leading-relaxed text-ink-muted">
                  {t(active.detail)}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 border-t border-hair/[0.06] pt-4 text-[12px] leading-relaxed text-ink-faint">
            {t(architectureSection.layerHint)}
          </p>
        </div>
      </div>
    </div>
  );
}

function Connector({ index, reducedMotion }: { index: number; reducedMotion: boolean }) {
  return (
    <div aria-hidden className="relative flex h-10 items-center justify-start pl-[27px]">
      <span className="absolute left-[27px] top-0 h-full w-px bg-gradient-to-b from-hair/[0.18] via-hair/[0.11] to-hair/[0.18]" />

      {!reducedMotion && (
        <motion.span
          className="absolute left-[25.5px] top-0 h-2 w-[4px] rounded-full bg-accent dot-glow-strong"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: [0, 40], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1.4,
            delay: index * 0.42,
            ease: 'linear',
          }}
        />
      )}

      <ArrowDown
        size={13}
        className="ml-5 text-ink-faint/70"
        strokeWidth={2}
        aria-hidden
      />
    </div>
  );
}
