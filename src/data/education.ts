import type { LocalizedText } from '@/i18n/types';

export type Education = {
  degree: LocalizedText;
  institution: string;
  period: LocalizedText;
};

export type Language = {
  name: LocalizedText;
  level: LocalizedText;
  /** 0–100, usado apenas como indicador visual */
  proficiency: number;
};

export const education: Education[] = [
  {
    degree: {
      en: "Bachelor's in Computer Science",
      pt: 'Graduação em Ciência da Computação',
    },
    institution: 'Estácio de Sá',
    period: { en: 'Jan 2025 – 2029', pt: 'Jan 2025 – 2029' },
  },
];

export const languages: Language[] = [
  {
    name: { en: 'Portuguese', pt: 'Português' },
    level: { en: 'Native', pt: 'Nativo' },
    proficiency: 100,
  },
  {
    name: { en: 'English', pt: 'Inglês' },
    level: { en: 'Fluent', pt: 'Fluente' },
    proficiency: 90,
  },
  {
    name: { en: 'Spanish', pt: 'Espanhol' },
    level: { en: 'Basic', pt: 'Básico' },
    proficiency: 10,
  },
];
