import { AnimatePresence, motion } from 'motion/react';
import { Languages } from 'lucide-react';
import { useLocale } from '@/i18n/locale';
import { nav } from '@/i18n/ui';
import { cn } from '@/lib/utils';

/** Alterna entre inglês e português, persistindo a escolha. */
export function LanguageToggle({ className }: { className?: string }) {
  const { locale, t, toggleLocale } = useLocale();
  const isEnglish = locale === 'en';
  const label = t(isEnglish ? nav.toPortuguese : nav.toEnglish);

  return (
    <motion.button
      type="button"
      onClick={toggleLocale}
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cn(
        'flex h-10 items-center gap-1.5 rounded-lg border border-hair/[0.08] px-2.5',
        'bg-hair/[0.03] text-ink-muted transition-colors duration-300',
        'hover:border-accent/30 hover:bg-accent/[0.08] hover:text-accent',
        className,
      )}
    >
      <Languages size={15} strokeWidth={1.8} aria-hidden />
      <span className="relative grid h-4 w-[22px] place-items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={locale}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[11px] font-medium uppercase tracking-wider"
          >
            {locale}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
