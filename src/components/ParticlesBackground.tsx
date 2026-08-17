import Particles from '@/components/Particles/Particles';
import { useThemeValue, type Theme } from '@/hooks/useTheme';

/**
 * Fundo de partículas do restante do corpo da página. Fica atrás de todo o
 * conteúdo (fixo, cobrindo o viewport inteiro), mas o hero permanece opaco
 * por cima dele graças ao fundo sólido do Waves — não sobrepõe o Waves.
 */
const PARTICLE_COLORS: Record<Theme, string[]> = {
  dark: ['#fff', '#fff', '#fff'],
  light: ['#000000', '#000000', '#000000'],
};

export function ParticlesBackground() {
  const theme = useThemeValue();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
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
