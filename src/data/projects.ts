import type { LocalizedText } from '@/i18n/types';

export type Project = {
  title: string;
  description: LocalizedText;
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
 *   description: {
 *     en: 'What the service does and which problem it solves.',
 *     pt: 'O que o serviço faz e qual problema resolve.',
 *   },
 *   technologies: ['Python', 'FastAPI', 'Docker'],
 *   github: 'https://github.com/usuario/repositorio',
 * }
 */
export const projects: Project[] = [
  {
    title: 'Fluxor',
    description: {
      en: 'Fluxor is a self-hosted personal finance tool that reads bank statement PDFs, automatically extracts and classifies each transaction as income or expense, and organizes spending into fully customizable categories and goals',
      pt: 'Fluxor é uma ferramenta self-hosted de finanças pessoais que lê PDFs de extrato bancário, extrai e classifica automaticamente cada transação como receita ou despesa, e organiza os gastos em categorias e metas totalmente personalizáveis',
    },
    technologies: ['Docker', 'Python', 'FastAPI'],
    github: 'https://github.com/gstv-lima/Fluxor-app',
    placeholder: false,
  },
  {
    title: 'valida-integracao',
    description: {
      en: 'valida-integracao is an automation tool for client verifications that would otherwise be time-consuming and repetitive.',
      pt: 'valida-integracao é uma ferramenta de automação para verificações de clientes que, de outra forma, seriam demoradas e repetitivas.',
    },
    technologies: ['NodeJS', 'JS'],
    github: 'https://github.com/gstv-lima/valida_integracao',
    placeholder: false,
  },
];
