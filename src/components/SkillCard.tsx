import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import type { Skill } from '@/data/skills';
import { useLocale } from '@/i18n/locale';
import { fadeUp } from '@/lib/animations';
import { cn } from '@/lib/utils';

/**
 * Card de tecnologia. No hover/foco revela a descrição curta
 * e onde aquela tecnologia aparece no perfil.
 */
export function SkillCard({ skill }: { skill: Skill }) {
  const [open, setOpen] = useState(false);
  const { t } = useLocale();
  const detailsId = useId();
  const Icon = skill.icon;

  return (
    <motion.li variants={fadeUp} className="list-none">
      <div
        tabIndex={0}
        role="group"
        aria-labelledby={`${detailsId}-name`}
        aria-describedby={detailsId}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={cn(
          'group relative h-full cursor-default overflow-hidden rounded-xl border glass p-4 shadow-card',
          'transition-[border-color,transform,background-color] duration-300 ease-smooth',
          open ? 'border-accent/30' : 'border-hair/[0.07]',
        )}
      >
        <motion.div
          animate={{ y: open ? -2 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        >
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors duration-300',
                open
                  ? 'border-accent/30 bg-accent/[0.12] text-accent'
                  : 'border-hair/[0.07] bg-hair/[0.03] text-ink-muted',
              )}
            >
              <motion.span
                animate={open ? { rotate: [0, -8, 0], scale: 1.06 } : { scale: 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid place-items-center"
              >
                <Icon size={17} strokeWidth={1.8} aria-hidden />
              </motion.span>
            </span>
            <div className="min-w-0">
              <p
                id={`${detailsId}-name`}
                className="truncate text-sm font-semibold tracking-tight text-ink"
              >
                {skill.name}
              </p>
              <p className="truncate text-[12px] text-ink-faint">{t(skill.description)}</p>
            </div>
          </div>

          {/* Detalhe revelado */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={detailsId}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-3 border-t border-hair/[0.07] pt-3 text-[12.5px] leading-relaxed text-ink-muted">
                  {t(skill.usage)}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.li>
  );
}
