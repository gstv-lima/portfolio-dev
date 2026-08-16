import { motion } from 'motion/react';
import { Activity } from 'lucide-react';
import { systemStatus } from '@/data/site';
import { fadeUp, stagger, viewportEarly } from '@/lib/animations';
import { cn } from '@/lib/utils';

/**
 * Painel decorativo de status.
 * Os indicadores são estáticos e não refletem monitoramento real.
 */
export function StatusPanel({ className }: { className?: string }) {
  return (
    <motion.div
      variants={stagger(0.08, 0.2)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportEarly}
      className={cn(
        'rounded-xl border border-white/[0.07] glass p-4 shadow-card sm:p-5',
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
          <Activity size={13} className="text-accent" aria-hidden />
          System status
        </p>
        <span className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
          demo
        </span>
      </div>

      <ul className="space-y-2.5">
        {systemStatus.map((item, index) => (
          <motion.li
            key={item.label}
            variants={fadeUp}
            className="group flex items-center gap-3 font-mono text-[12.5px]"
          >
            <span className="w-16 shrink-0 tracking-wide text-ink-muted">{item.label}</span>
            <span aria-hidden className="h-px flex-1 bg-white/[0.06]" />
            <span className="flex items-center gap-2">
              <span className="relative grid h-2 w-2 place-items-center">
                <motion.span
                  className="absolute inset-0 rounded-full bg-accent/40"
                  animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: 'easeOut',
                    delay: index * 0.45,
                  }}
                />
                <span className="relative h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(61,220,151,0.8)]" />
              </span>
              <span className="w-[62px] text-right text-[11.5px] tracking-wider text-accent-soft">
                {item.state}
              </span>
            </span>
          </motion.li>
        ))}
      </ul>

      <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] leading-relaxed text-ink-faint">
        Painel ilustrativo — representa o tipo de ambiente com que trabalho.
      </p>
    </motion.div>
  );
}
