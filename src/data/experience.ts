import type { LocalizedList, LocalizedText } from '@/i18n/types';

export type Experience = {
  id: string;
  role: LocalizedText;
  company: string;
  period: LocalizedText;
  current: boolean;
  /** Resumo curto exibido sempre */
  summary: LocalizedText;
  /** Detalhes exibidos ao expandir o item */
  highlights: LocalizedList;
  /** Tecnologias / domínios envolvidos */
  tags: LocalizedList;
};

/** Ordenado do mais recente para o mais antigo. */
export const experiences: Experience[] = [
  {
    id: 'dev-software',
    role: { en: 'Software Developer', pt: 'Desenvolvedor de Software' },
    company: 'CDNTV',
    period: { en: 'Nov 2025 – Present', pt: 'Nov 2025 – Presente' },
    current: true,
    summary: {
      en: 'Development and maintenance of backend applications in Python, with REST APIs, microservices and integrations between systems.',
      pt: 'Desenvolvimento e manutenção de aplicações backend em Python, com APIs REST, microserviços e integrações entre sistemas.',
    },
    highlights: {
      en: [
        'Development and maintenance of backend applications',
        'Python, FastAPI and Flask',
        'REST APIs',
        'Microservice architectures',
        'Integrations between systems',
        'Docker',
        'Linux',
        'Production troubleshooting and debugging',
        'Git and GitLab',
        'CI/CD',
        'Jira',
        'Application monitoring',
      ],
      pt: [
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
    },
    tags: {
      en: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux', 'CI/CD'],
      pt: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux', 'CI/CD'],
    },
  },
  {
    id: 'analista-rede',
    role: { en: 'Network Analyst', pt: 'Analista de Rede' },
    company: 'CDNTV',
    period: { en: 'Jun 2025 – Nov 2025', pt: 'Jun 2025 – Nov 2025' },
    current: false,
    summary: {
      en: 'Diagnosing connectivity and communication between equipment and servers, with administration of Linux and MikroTik environments.',
      pt: 'Diagnóstico de conectividade e comunicação entre equipamentos e servidores, com administração de ambientes Linux e MikroTik.',
    },
    highlights: {
      en: [
        'Connectivity troubleshooting',
        'Route analysis',
        'Diagnosing communication between equipment and servers',
        'Configuration and support of MikroTik environments',
        'Linux server administration',
        'Infrastructure monitoring',
        'Investigation of failures and degradations',
      ],
      pt: [
        'Troubleshooting de conectividade',
        'Análise de rotas',
        'Diagnóstico de comunicação entre equipamentos e servidores',
        'Configuração e suporte a ambientes MikroTik',
        'Administração de servidores Linux',
        'Monitoramento de infraestrutura',
        'Investigação de falhas e degradações',
      ],
    },
    tags: {
      en: ['Networking', 'MikroTik', 'Linux', 'Infrastructure'],
      pt: ['Redes', 'MikroTik', 'Linux', 'Infraestrutura'],
    },
  },
  {
    id: 'suporte-tecnico',
    role: { en: 'Technical Support', pt: 'Suporte Técnico' },
    company: 'CDNTV',
    period: { en: 'Oct 2024 – Jun 2025', pt: 'Out 2024 – Jun 2025' },
    current: false,
    summary: {
      en: 'Operations and support in Linux environments, focused on troubleshooting, log analysis and monitoring of applications and infrastructure.',
      pt: 'Operação e suporte em ambientes Linux, com foco em troubleshooting, análise de logs e monitoramento de aplicações e infraestrutura.',
    },
    highlights: {
      en: [
        'Technical support in Linux environments',
        'Server administration',
        'Service management',
        'Troubleshooting',
        'Log analysis',
        'Incident diagnosis',
        'Monitoring of applications and infrastructure',
      ],
      pt: [
        'Suporte técnico em ambientes Linux',
        'Administração de servidores',
        'Gerenciamento de serviços',
        'Troubleshooting',
        'Análise de logs',
        'Diagnóstico de incidentes',
        'Monitoramento de aplicações e infraestrutura',
      ],
    },
    tags: {
      en: ['Linux', 'Servers', 'Logs', 'Monitoring'],
      pt: ['Linux', 'Servidores', 'Logs', 'Monitoramento'],
    },
  },
];
