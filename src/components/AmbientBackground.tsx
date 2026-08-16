import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';
import { usePrefersReducedMotion, useIsMobile } from '@/hooks/useMediaQuery';

/**
 * Plano de fundo do hero: grade técnica + dois halos que reagem
 * muito discretamente ao cursor. Apenas transform/opacity.
 */
export function AmbientBackground() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 40, damping: 22, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const haloOneX = useTransform(smoothX, [0, 1], [-24, 24]);
  const haloOneY = useTransform(smoothY, [0, 1], [-16, 16]);
  const haloTwoX = useTransform(smoothX, [0, 1], [18, -18]);
  const haloTwoY = useTransform(smoothY, [0, 1], [12, -12]);
  const gridX = useTransform(smoothX, [0, 1], [-8, 8]);
  const gridY = useTransform(smoothY, [0, 1], [-6, 6]);

  useEffect(() => {
    if (reducedMotion || isMobile) return;

    const onPointerMove = (event: PointerEvent) => {
      pointerX.set(event.clientX / window.innerWidth);
      pointerY.set(event.clientY / window.innerHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [pointerX, pointerY, reducedMotion, isMobile]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        style={reducedMotion ? undefined : { x: gridX, y: gridY }}
        className="absolute -inset-24 grid-bg mask-fade-b opacity-[0.9]"
      />

      <motion.div
        style={reducedMotion ? undefined : { x: haloOneX, y: haloOneY }}
        className="absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-accent/[0.07] blur-[110px]"
      />
      <motion.div
        style={reducedMotion ? undefined : { x: haloTwoX, y: haloTwoY }}
        className="absolute -right-20 top-24 h-[380px] w-[380px] rounded-full bg-signal/[0.06] blur-[110px]"
      />

      {/* Linha de horizonte sutil */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
    </div>
  );
}
