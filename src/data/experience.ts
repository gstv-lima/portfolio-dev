export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  current: boolean;
  /** Resumo curto exibido sempre */
  summary: string;
  /** Detalhes exibidos ao expandir o item */
  highlights: string[];
  /** Tecnologias / domínios envolvidos */
  tags: string[];
};

/** Ordenado do mais recente para o mais antigo. */
export const experiences: Experience[] = [
  {
    id: 'dev-software',
    role: 'Desenvolvedor de Software',
    company: 'CDNTV',
    period: 'Nov 2025 – Presente',
    current: true,
    summary:
      'Desenvolvimento e manutenção de aplicações backend em Python, com APIs REST, microserviços e integrações entre sistemas.',
    highlights: [
      'Desenvolvimento e manutenção de aplicações backend',
      'Python, FastAPI e Flask',
      'APIs REST',
      'Arquiteturas de microserviços',
      'Integrações entre sistemas',
      'Docker',
      'Linux',
      'Troubleshooting e debugging em produção',
      'Git e GitLab',
      'CI/CD',
      'Jira',
      'Monitoramento de aplicações',
    ],
    tags: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux', 'CI/CD'],
  },
  {
    id: 'analista-rede',
    role: 'Analista de Rede',
    company: 'CDNTV',
    period: 'Jun 2025 – Nov 2025',
    current: false,
    summary:
      'Diagnóstico de conectividade e comunicação entre equipamentos e servidores, com administração de ambientes Linux e MikroTik.',
    highlights: [
      'Troubleshooting de conectividade',
      'Análise de rotas',
      'Diagnóstico de comunicação entre equipamentos e servidores',
      'Configuração e suporte a ambientes MikroTik',
      'Administração de servidores Linux',
      'Monitoramento de infraestrutura',
      'Investigação de falhas e degradações',
    ],
    tags: ['Redes', 'MikroTik', 'Linux', 'Infraestrutura'],
  },
  {
    id: 'suporte-tecnico',
    role: 'Suporte Técnico',
    company: 'CDNTV',
    period: 'Out 2024 – Jun 2025',
    current: false,
    summary:
      'Operação e suporte em ambientes Linux, com foco em troubleshooting, análise de logs e monitoramento de aplicações e infraestrutura.',
    highlights: [
      'Suporte técnico em ambientes Linux',
      'Administração de servidores',
      'Gerenciamento de serviços',
      'Troubleshooting',
      'Análise de logs',
      'Diagnóstico de incidentes',
      'Monitoramento de aplicações e infraestrutura',
    ],
    tags: ['Linux', 'Servidores', 'Logs', 'Monitoramento'],
  },
];