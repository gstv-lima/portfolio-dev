import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Section } from '@/components/Section';

export function Experience() {
  return (
    <Section
      id="experiencia"
      eyebrow="03 / trajetória"
      title="Experiência profissional"
      description="Da operação de rede ao desenvolvimento backend, dentro da mesma empresa. Clique em cada cargo para ver as atividades."
    >
      <ExperienceTimeline />
    </Section>
  );
}
