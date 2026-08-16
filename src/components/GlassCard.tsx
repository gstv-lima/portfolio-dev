import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import type { MouseEvent, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Spotlight radial seguindo o cursor */
  spotlight?: boolean;
  /** Elevação sutil no hover */
  lift?: boolean;
  as?: 'div' | 'article' | 'li';
};

const motionTags = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
};

/**
 * Card base do projeto: superfície de vidro discreta, borda hairline
 * e spotlight opcional que segue o cursor (apenas opacity/transform).
 */
export function GlassCard({
  children,
  className,
  spotlight = true,
  lift = true,
  as = 'div',
}: GlassCardProps) {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgb(var(--accent) / 0.08), transparent 70%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (!spotlight) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const MotionTag = motionTags[as] as typeof motion.div;

  return (
    <MotionTag
      onMouseMove={handleMouseMove}
      whileHover={lift ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-hair/[0.07] glass',
        'shadow-card transition-colors duration-300 ease-smooth hover:border-hair/[0.14]',
        className,
      )}
    >
      {spotlight && (
        <motion.span
          aria-hidden
          style={{ background }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}
      <div className="relative">{children}</div>
    </MotionTag>
  );
}
