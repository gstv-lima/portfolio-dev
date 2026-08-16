export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export type Language = {
  name: string;
  level: string;
  /** 0–100, usado apenas como indicador visual */
  proficiency: number;
};

export const education: Education[] = [
  {
    degree: 'Graduação em Ciência da Computação',
    institution: 'Estácio de Sá',
    period: 'Jan 2025 – 2029',
  },
];

export const languages: Language[] = [
  { name: 'Português', level: 'Nativo', proficiency: 100 },
  { name: 'Inglês', level: 'Fluente', proficiency: 90 },
  { name: 'Espanhol', level: 'Básico', proficiency: 10 }
];
