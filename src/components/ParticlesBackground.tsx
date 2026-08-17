import { useEffect, useRef } from 'react';
import Particles from '@/components/Particles/Particles';
import { useThemeValue, type Theme } from '@/hooks/useTheme';

/**
 * Fundo de partículas do restante do corpo da página.
 *
 * Fica fixo, cobrindo o viewport inteiro — o canvas do WebGL precisa manter
 * a proporção do viewport, senão os pontos ficam esparsos/quebrados (a cena
 * usa uma câmera em perspectiva, não um padrão que "ladrilha" bem em
 * proporções muito altas). Por isso não pode ser esticado por toda a altura
 * da página como um bloco absoluto.
 *
 * Em vez disso, é recortado (clip-path) para só aparecer abaixo do fim do
 * Hero, acompanhando o scroll — assim nunca aparece atrás do Waves nem da
 * sua máscara de esmaecimento no fim da seção.
 */
const PARTICLE_COLORS: Record<Theme, string[]> = {
  dark: ['#fff', '#fff', '#fff'],
  light: ['#000000', '#000000', '#000000'],
};

export function ParticlesBackground() {
  const theme = useThemeValue();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const hero = document.getElementById('top');
    if (!container || !hero) return;

    let frameId: number | null = null;

    const update = () => {
      frameId = null;
      const bottom = Math.max(0, hero.getBoundingClientRect().bottom);
      container.style.clipPath = `inset(${bottom}px 0 0 0)`;
    };

    const requestUpdate = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Particles
        key={theme}
        particleColors={PARTICLE_COLORS[theme]}
        particleCount={200}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={100}
        moveParticlesOnHover={true}
        particleHoverFactor={0.3}
        alphaParticles={false}
        disableRotation={true}
      />
    </div>
  );
}
