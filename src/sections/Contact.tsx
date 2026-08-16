import { motion } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { Section } from '@/components/Section';
import { contact } from '@/data/site';
import { useLocale } from '@/i18n/locale';
import { contactSection } from '@/i18n/ui';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

type ContactChannel = {
  id: string;
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  /** Valor copiável (email/telefone) */
  copy?: string;
  external?: boolean;
};

export function Contact() {
  const { t } = useLocale();

  const channels: ContactChannel[] = [
    {
      id: 'email',
      icon: <Mail size={17} strokeWidth={1.8} aria-hidden />,
      label: t(contactSection.email),
      value: contact.email,
      href: `mailto:${contact.email}`,
      copy: contact.email,
    },
    {
      id: 'phone',
      icon: <Phone size={17} strokeWidth={1.8} aria-hidden />,
      label: t(contactSection.phone),
      value: contact.phone,
      href: `tel:+${contact.phoneRaw}`,
      copy: contact.phone,
    },
  ];

  if (contact.github) {
    channels.push({
      id: 'github',
      icon: <Github size={17} strokeWidth={1.8} aria-hidden />,
      label: 'GitHub',
      value: contact.github.replace(/^https?:\/\//, ''),
      href: contact.github,
      external: true,
    });
  }

  if (contact.linkedin) {
    channels.push({
      id: 'linkedin',
      icon: <Linkedin size={17} strokeWidth={1.8} aria-hidden />,
      label: 'LinkedIn',
      value: contact.linkedin.replace(/^https?:\/\//, ''),
      href: contact.linkedin,
      external: true,
    });
  }

  const missing = [
    !contact.github && 'GitHub',
    !contact.linkedin && 'LinkedIn',
  ].filter(Boolean) as string[];

  return (
    <Section
      id="contato"
      eyebrow={t(contactSection.eyebrow)}
      title={t(contactSection.title)}
      description={t(contactSection.description)}
    >
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportEarly}
        className="grid gap-3 sm:grid-cols-2"
      >
        {channels.map((channel) => (
          <ContactRow key={channel.id} channel={channel} />
        ))}
      </motion.ul>

      {missing.length > 0 && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportEarly}
          className="mt-6 text-[12.5px] leading-relaxed text-ink-faint"
        >
          {missing.join(` ${t(contactSection.and)} `)} {t(contactSection.missingBefore)}{' '}
          <code className="rounded bg-hair/[0.05] px-1 py-0.5 font-mono text-[11.5px] text-ink-muted">
            src/data/site.ts
          </code>
          .
        </motion.p>
      )}
    </Section>
  );
}

function ContactRow({ channel }: { channel: ContactChannel }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(id);
  }, [copied]);

  const handleCopy = async () => {
    if (!channel.copy) return;
    try {
      await navigator.clipboard.writeText(channel.copy);
      setCopied(true);
    } catch {
      // Clipboard indisponível (contexto não seguro) — o link continua funcionando.
    }
  };

  return (
    <motion.li variants={fadeUp} className="list-none">
      <div className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-hair/[0.07] glass p-4 shadow-card transition-colors duration-300 hover:border-accent/25 sm:p-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-hair/[0.07] bg-hair/[0.03] text-ink-muted transition-colors duration-300 group-hover:border-accent/25 group-hover:bg-accent/[0.10] group-hover:text-accent">
          {channel.icon}
        </span>

        <a
          href={channel.href}
          {...(channel.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          className="min-w-0 flex-1 rounded-md"
        >
          <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-faint">
            {channel.label}
          </span>
          <span className="mt-0.5 block truncate text-[14px] font-medium tracking-tight text-ink transition-colors group-hover:text-accent-soft">
            {channel.value}
          </span>
          {/* Expande a área clicável para todo o card */}
          <span aria-hidden className="absolute inset-0" />
        </a>

        {channel.copy && (
          <motion.button
            type="button"
            onClick={handleCopy}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            aria-label={`${t(contactSection.copy)} ${channel.label.toLowerCase()}`}
            className={cn(
              'relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors',
              copied
                ? 'border-accent/40 bg-accent/[0.12] text-accent'
                : 'border-hair/[0.07] bg-hair/[0.03] text-ink-faint hover:text-ink',
            )}
          >
            {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
            <span className="sr-only" role="status">
              {copied ? t(contactSection.copied) : ''}
            </span>
          </motion.button>
        )}
      </div>
    </motion.li>
  );
}
