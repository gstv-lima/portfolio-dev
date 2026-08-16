import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { contact, profile } from '@/data/site';
import { useLocale } from '@/i18n/locale';
import { nav } from '@/i18n/ui';

export function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  const links = [
    { href: `mailto:${contact.email}`, label: 'Email', icon: Mail, external: false },
    contact.github && {
      href: contact.github,
      label: 'GitHub',
      icon: Github,
      external: true,
    },
    contact.linkedin && {
      href: contact.linkedin,
      label: 'LinkedIn',
      icon: Linkedin,
      external: true,
    },
  ].filter(Boolean) as {
    href: string;
    label: string;
    icon: typeof Mail;
    external: boolean;
  }[];

  return (
    <footer className="relative border-t border-hair/[0.06] py-10">
      <div className="container-page flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-[13px] tracking-tight text-ink">
            {profile.terminalUser}@{profile.terminalHost}
            <span className="text-ink-faint">:~$</span>{' '}
            <span className="text-ink-muted">exit</span>
          </p>
          <p className="mt-1.5 text-[12px] text-ink-faint">
            © {year} {profile.name} — {t(profile.role)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                aria-label={link.label}
                {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                className="grid h-9 w-9 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors hover:border-accent/30 hover:text-accent"
              >
                <Icon size={15} aria-hidden />
              </motion.a>
            );
          })}

          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t(nav.backToTop)}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors hover:border-accent/30 hover:text-accent"
          >
            <ArrowUp size={15} aria-hidden/>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
