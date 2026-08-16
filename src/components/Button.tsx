import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'sm' | 'md';

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Ícone à esquerda */
  icon?: ReactNode;
  /** Ícone à direita — recebe um leve deslocamento no hover */
  trailingIcon?: ReactNode;
  className?: string;
};

type ButtonAsButton = BaseProps & {
  as?: 'button';
  onClick?: () => void;
  type?: 'button' | 'submit';
  'aria-label'?: string;
};

type ButtonAsLink = BaseProps & {
  as: 'a';
  href: string;
  external?: boolean;
  'aria-label'?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent/[0.12] text-accent-soft border-accent/30 hover:bg-accent/[0.18] hover:border-accent/50',
  outline:
    'bg-white/[0.02] text-ink border-white/10 hover:bg-white/[0.05] hover:border-white/20',
  ghost:
    'bg-transparent text-ink-muted border-transparent hover:text-ink hover:bg-white/[0.04]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-[13px] gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'outline',
    size = 'md',
    icon,
    trailingIcon,
    className,
  } = props;

  const classes = cn(
    'group relative inline-flex select-none items-center justify-center overflow-hidden',
    'rounded-lg border font-medium tracking-tight',
    'transition-colors duration-300 ease-smooth',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  const content = (
    <>
      {/* Brilho discreto que atravessa o botão no hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.10] to-transparent transition-transform duration-700 ease-smooth group-hover:translate-x-full motion-reduce:hidden"
      />
      {icon && (
        <span className="relative shrink-0 transition-transform duration-300 ease-smooth group-hover:-translate-y-px">
          {icon}
        </span>
      )}
      <span className="relative">{children}</span>
      {trailingIcon && (
        <span className="relative shrink-0 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5">
          {trailingIcon}
        </span>
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 420, damping: 26 },
  };

  if (props.as === 'a') {
    const externalProps = props.external
      ? { target: '_blank', rel: 'noreferrer noopener' }
      : {};
    return (
      <motion.a
        href={props.href}
        aria-label={props['aria-label']}
        className={classes}
        {...externalProps}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      aria-label={props['aria-label']}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
