import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '@/data/site';
import { terminalCommands, type TerminalCommand, type TerminalOutput } from '@/data/terminal';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { useLocale } from '@/i18n/locale';
import { terminal as terminalUi } from '@/i18n/ui';
import type { Locale } from '@/i18n/types';
import { cn } from '@/lib/utils';

const TYPING_SPEED_MS = 55;
const PAUSE_BEFORE_OUTPUT_MS = 240;
const PAUSE_BETWEEN_COMMANDS_MS = 1100;

type Entry = {
  key: string;
  command: string;
  output: TerminalOutput[] | null;
};

/**
 * Representação visual de um terminal, não um shell real.
 * Digita a sequência de comandos e permite reexecutar qualquer um deles.
 */
export function Terminal({ className }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const { locale, t } = useLocale();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [typing, setTyping] = useState('');
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  const timers = useRef<number[]>([]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const counter = useRef(0);

  const clearTimers = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  const delay = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }, []);

  // Sequência automática de digitação
  useEffect(() => {
    if (done || index >= terminalCommands.length) return;

    const current = terminalCommands[index];

    if (reducedMotion) {
      // Sem animação: mostra tudo de uma vez
      setEntries(
        terminalCommands.map((cmd, i) => ({
          key: `auto-${i}`,
          command: cmd.command,
          output: cmd.output,
        })),
      );
      setDone(true);
      return;
    }

    let char = 0;
    const type = () => {
      char += 1;
      setTyping(current.command.slice(0, char));

      if (char < current.command.length) {
        delay(type, TYPING_SPEED_MS);
        return;
      }

      delay(() => {
        setTyping('');
        counter.current += 1;
        setEntries((prev) => [
          ...prev,
          { key: `auto-${counter.current}`, command: current.command, output: current.output },
        ]);

        delay(() => {
          if (index + 1 >= terminalCommands.length) {
            setDone(true);
          } else {
            setIndex((i) => i + 1);
          }
        }, PAUSE_BETWEEN_COMMANDS_MS);
      }, PAUSE_BEFORE_OUTPUT_MS);
    };

    delay(type, index === 0 ? 700 : 260);
    return clearTimers;
  }, [index, done, reducedMotion, delay, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  // Mantém a última linha visível
  useEffect(() => {
    const el = viewportRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, typing]);

  const runCommand = (cmd: TerminalCommand) => {
    clearTimers();
    setDone(true);
    setTyping('');
    counter.current += 1;
    setEntries((prev) => {
      const next = [
        ...prev,
        { key: `manual-${counter.current}`, command: cmd.command, output: cmd.output },
      ];
      // Limita o histórico para não crescer indefinidamente
      return next.slice(-8);
    });
  };

  const prompt = `${profile.terminalUser}@${profile.terminalHost}:~$`;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-hair/[0.08] bg-base-900/70 shadow-card backdrop-blur-xl',
        className,
      )}
    >
      {/* Barra de título */}
      <div className="flex items-center gap-3 border-b border-hair/[0.06] bg-hair/[0.02] px-4 py-2.5">
        <div aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        </div>
        <p className="flex-1 truncate text-center font-mono text-[11px] text-ink-faint">
          {profile.terminalUser}@{profile.terminalHost} — bash
        </p>
        <span aria-hidden className="w-[52px]" />
      </div>

      {/* Saída */}
      <div
        ref={viewportRef}
        role="log"
        aria-live="polite"
        aria-label={t(terminalUi.outputLabel)}
        className="h-[280px] overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:h-[320px] sm:px-5"
      >
        <AnimatePresence initial={false}>
          {entries.map((entry) => (
            <motion.div
              key={entry.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 last:mb-0"
            >
              <p className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-accent/90">{prompt}</span>
                <span className="text-ink">{entry.command}</span>
              </p>
              {entry.output && (
                <div className="mt-1.5 space-y-1.5 pl-0 sm:pl-1">
                  {entry.output.map((line, i) => (
                    <OutputLine key={i} line={line} locale={locale} delay={i * 0.06} />
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Linha em digitação / cursor ocioso */}
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-accent/90">{prompt}</span>
          <span className="text-ink">
            {typing}
            <motion.span
              aria-hidden
              animate={reducedMotion ? undefined : { opacity: [1, 1, 0, 0] }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-accent/80"
            />
          </span>
        </p>
      </div>

      {/* Comandos disponíveis */}
      <div className="flex flex-wrap items-center gap-2 border-t border-hair/[0.06] bg-hair/[0.02] px-4 py-3">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
          {t(terminalUi.run)}
        </span>
        {terminalCommands.map((cmd) => (
          <motion.button
            key={cmd.command}
            type="button"
            onClick={() => runCommand(cmd)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className="rounded-md border border-hair/[0.08] bg-hair/[0.03] px-2.5 py-1 font-mono text-[11.5px] text-ink-muted transition-colors hover:border-accent/30 hover:bg-accent/[0.08] hover:text-accent-soft"
          >
            {cmd.command}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function OutputLine({
  line,
  locale,
  delay,
}: {
  line: TerminalOutput;
  locale: Locale;
  delay: number;
}) {
  const common = {
    initial: { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] as const },
  };

  if (line.type === 'chips') {
    return (
      <motion.div {...common} className="flex flex-wrap gap-1.5">
        {line.value[locale].map((chip) => (
          <span
            key={chip}
            className="rounded border border-accent/20 bg-accent/[0.07] px-1.5 py-0.5 text-[11.5px] text-accent-soft"
          >
            {chip}
          </span>
        ))}
      </motion.div>
    );
  }

  if (line.type === 'list') {
    return (
      <motion.ul {...common} className="space-y-1">
        {line.value[locale].map((item) => (
          <li key={item} className="flex items-center gap-2 text-ink">
            <span aria-hidden className="text-ink-faint">
              ›
            </span>
            {item}
          </li>
        ))}
      </motion.ul>
    );
  }

  return (
    <motion.p
      {...common}
      className={line.type === 'muted' ? 'text-ink-faint' : 'text-ink'}
    >
      {line.value[locale]}
    </motion.p>
  );
}
