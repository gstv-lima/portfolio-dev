import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Menu, TerminalSquare, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { navItems, profile } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useLocale } from '@/i18n/locale';
import { nav } from '@/i18n/ui';
import { cn, scrollToSection } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const { t } = useLocale();

  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const active = useActiveSection(sectionIds);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  // Trava o scroll do body e fecha o menu com Escape
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleNavigate = (id: string) => {
    setMenuOpen(false);
    // Aguarda o fechamento do menu antes de rolar
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth',
        scrolled
          ? 'border-b border-hair/[0.06] bg-base-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav
        aria-label={t(nav.ariaLabel)}
        className="container-page flex h-16 items-center justify-between gap-4"
      >
        <motion.a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight text-ink"
        >
          <span className="grid h-8 w-8 place-items-center rounded-md border border-accent/25 bg-accent/[0.08] text-accent">
            <TerminalSquare size={16} strokeWidth={2} aria-hidden />
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
          <span className="sm:hidden">Gustavo</span>
        </motion.a>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavigate(item.id);
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative block rounded-md px-3 py-2 text-[13px] font-medium transition-colors duration-300',
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md border border-hair/[0.08] bg-hair/[0.05]"
                    />
                  )}
                  {t(item.label)}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t(menuOpen ? nav.closeMenu : nav.openMenu)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-hair/[0.08] bg-hair/[0.03] text-ink transition-colors hover:bg-hair/[0.07] md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -60, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 60, scale: 0.8 }}
                transition={{ duration: 0.18 }}
                className="grid place-items-center"
              >
                {menuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-hair/[0.06] bg-base-950/95 backdrop-blur-xl md:hidden"
          >
            <ul className="container-page flex flex-col gap-1 py-4">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.3 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={cn(
                      'flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors',
                      active === item.id
                        ? 'bg-hair/[0.05] text-ink'
                        : 'text-ink-muted hover:bg-hair/[0.03] hover:text-ink',
                    )}
                  >
                    {t(item.label)}
                    <span aria-hidden className="font-mono text-[11px] text-ink-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
