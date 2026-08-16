import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { useLocale } from '@/i18n/locale';
import { nav } from '@/i18n/ui';
import { cn } from '@/lib/utils';

/** Alterna entre tema claro e escuro, persistindo a escolha. */
export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const isDark = theme === 'dark';
  const label = t(isDark ? nav.toLight : nav.toDark);

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cn(
        'grid h-10 w-10 place-items-center overflow-hidden rounded-lg border border-hair/[0.08]',
        'bg-hair/[0.03] text-ink-muted transition-colors duration-300',
        'hover:border-accent/30 hover:bg-accent/[0.08] hover:text-accent',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -75, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 75, scale: 0.6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="grid place-items-center"
        >
          {isDark ? (
            <Sun size={17} strokeWidth={1.8} aria-hidden />
          ) : (
            <Moon size={17} strokeWidth={1.8} aria-hidden />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
