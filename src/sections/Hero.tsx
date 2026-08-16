import { motion } from 'motion/react';
import { ArrowRight, Github, MapPin, Mail } from 'lucide-react';
import { AmbientBackground } from '@/components/AmbientBackground';
import { Button } from '@/components/Button';
import { StatusPanel } from '@/components/StatusPanel';
import { Terminal } from '@/components/Terminal';
import { contact, profile } from '@/data/site';
import { useLocale } from '@/i18n/locale';
import { hero } from '@/i18n/ui';
import { fadeUp, stagger } from '@/lib/animations';
import { scrollToSection } from '@/lib/utils';

export function Hero() {
  const { t, tList } = useLocale();
  const headline = tList(profile.headline);

  return (
    <section
      id="top"
      aria-label={t(hero.presentation)}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32"
    >
      <AmbientBackground />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          {/* Coluna de texto */}
          <motion.div variants={stagger(0.09, 0.15)} initial="hidden" animate="visible">
            <motion.p
              variants={fadeUp}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-hair/[0.08] bg-hair/[0.03] py-1.5 pl-2 pr-3.5 font-mono text-[11.5px] text-ink-muted backdrop-blur"
            >
              <span className="relative grid h-4 w-4 place-items-center">
                <motion.span
                  className="absolute h-1.5 w-1.5 rounded-full bg-accent/50"
                  animate={{ scale: [1, 2.4, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t(profile.role)}
            </motion.p>

            <h1 className="text-balance text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:text-[56px]">
              {headline.map((line, index) => (
                <motion.span
                  key={line}
                  variants={fadeUp}
                  className={
                    index === headline.length - 1
                      ? 'block text-ink-muted'
                      : 'block text-gradient'
                  }
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-ink-muted sm:text-base"
            >
              <span className="font-medium text-ink">{profile.name}</span> — {t(profile.tagline)}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                onClick={() => scrollToSection('experiencia')}
                trailingIcon={<ArrowRight size={16} aria-hidden />}
              >
                {t(hero.viewExperience)}
              </Button>

              {contact.github ? (
                <Button
                  as="a"
                  href={contact.github}
                  external
                  variant="outline"
                  icon={<Github size={16} aria-hidden />}
                >
                  GitHub
                </Button>
              ) : (
                <Button
                  as="a"
                  href={`mailto:${contact.email}`}
                  variant="outline"
                  icon={<Mail size={16} aria-hidden />}
                >
                  {t(hero.getInTouch)}
                </Button>
              )}
            </motion.div>

            {profile.location && (
              <motion.p
                variants={fadeUp}
                className="mt-6 flex items-center gap-1.5 text-[12.5px] text-ink-faint"
              >
                <MapPin size={13} aria-hidden />
                {t(profile.location)}
              </motion.p>
            )}
          </motion.div>

          {/* Coluna técnica */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <Terminal />
            <StatusPanel />
          </motion.div>
        </div>
      </div>

      <ScrollHint />
    </section>
  );
}

function ScrollHint() {
  const { t } = useLocale();

  return (
    <motion.button
      type="button"
      onClick={() => scrollToSection('sobre')}
      aria-label={t(hero.scrollHint)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-lg px-3 py-2 text-ink-faint transition-colors hover:text-ink-muted lg:flex"
    >
      <span className="font-mono text-[10.5px] uppercase tracking-[0.2em]">{t(hero.scroll)}</span>
      <motion.span
        aria-hidden
        animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="h-6 w-px bg-gradient-to-b from-accent/70 to-transparent"
      />
    </motion.button>
  );
}
