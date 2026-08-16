import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';
import Waves from '@/components/Waves/Waves';
import { usePrefersReducedMotion, useIsMobile } from '@/hooks/useMediaQuery';
import { useThemeValue } from '@/hooks/useTheme';

/**
 * Plano de fundo do hero: malha de ondas reativa ao cursor (React Bits) +
 * dois halos que respondem muito discretamente ao movimento do mouse.
 *
 * As ondas substituem a grade técnica que existia aqui: os dois são padrões de
 * linha e sobrepô-los deixava o fundo ruidoso.
 */
export function AmbientBackground() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const theme = useThemeValue();
  const isDark = theme === 'dark';

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 40, damping: 22, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const haloOneX = useTransform(smoothX, [0, 1], [-24, 24]);
  const haloOneY = useTransform(smoothY, [0, 1], [-16, 16]);
  const haloTwoX = useTransform(smoothX, [0, 1], [18, -18]);
  const haloTwoY = useTransform(smoothY, [0, 1], [12, -12]);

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
      {/*
        Escuro: linhas brancas sobre preto. Claro: linhas escuras sobre branco.
        A opacidade do traço é o que mantém o texto do hero legível — suba os
        valores abaixo para um fundo mais marcado.
      */}
      <Waves
        className="waves--fade-bottom"
        lineColor={isDark ? 'rgba(255, 255, 255, 0.17)' : 'rgba(13, 20, 30, 0.14)'}
        backgroundColor={isDark ? '#06080b' : '#ffffff'}
        waveSpeedX={0.02}
        waveSpeedY={0.01}
        waveAmpX={40}
        waveAmpY={20}
        friction={0.9}
        tension={0.01}
        maxCursorMove={120}
        xGap={12}
        yGap={36}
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
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-hair/[0.07] to-transparent" />
    </div>
  );
}
