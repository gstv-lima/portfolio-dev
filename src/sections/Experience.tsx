import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Section } from '@/components/Section';
import { useLocale } from '@/i18n/locale';
import { experienceSection } from '@/i18n/ui';

export function Experience() {
  const { t } = useLocale();

  return (
    <Section
      id="experiencia"
      eyebrow={t(experienceSection.eyebrow)}
      title={t(experienceSection.title)}
      description={t(experienceSection.description)}
    >
      <ExperienceTimeline />
    </Section>
  );
}
