export type Project = {
  title: string;
  description: string;
  technologies: string[];
  /** URL do repositório. `null` esconde o link. */
  github: string | null;
  /** URL de demo/serviço. `null` esconde o link. */
  link?: string | null;
  /**
   * Marca o card como vaga a preencher. Cards com `placeholder: true`
   * são renderizados como slot vazio, sem afirmar nada sobre o perfil.
   * Remova a flag ao inserir um projeto real.
   */
  placeholder?: boolean;
};

/**
 * COMO PREENCHER
 * --------------
 * Substitua os itens abaixo por projetos reais e remova `placeholder: true`.
 *
 * {
 *   title: 'Nome do serviço',
 *   description: 'O que o serviço faz e qual problema resolve.',
 *   technologies: ['Python', 'FastAPI', 'Docker'],
 *   github: 'https://github.com/usuario/repositorio',
 * }
 */
export const projects: Project[] = [
  {
    title: 'Fluxor',
    description: 'Fluxor is a self-hosted personal finance tool that reads bank statement PDFs, automatically extracts and classifies each transaction as income or expense, and organizes spending into fully customizable categories and goals',
    technologies: ['Docker', 'Python', 'FastAPI'],
    github: 'https://github.com/gstv-lima/Fluxor-app',
    placeholder: false,
  },
  {
    title: 'valida-integracao',
    description: 'valida-integracao is an automation tool for client verifications that would otherwise be time-consuming and repetitive.',
    technologies: ['NodeJS', 'JS'],
    github: 'https://github.com/gstv-lima/valida_integracao',
    placeholder: false,
  },
];
