import type { LocalizedList, LocalizedText } from '@/i18n/types';

export type TerminalCommand = {
  /** Comando digitado após o prompt */
  command: string;
  /** Linhas de saída. Strings simples ou chips agrupados. */
  output: TerminalOutput[];
};

export type TerminalOutput =
  | { type: 'text'; value: LocalizedText }
  | { type: 'muted'; value: LocalizedText }
  | { type: 'chips'; value: LocalizedList }
  | { type: 'list'; value: LocalizedList };

export const terminalCommands: TerminalCommand[] = [
  {
    command: 'whoami',
    output: [
      {
        type: 'text',
        value: { en: 'Backend Developer', pt: 'Desenvolvedor Backend' },
      },
      {
        type: 'muted',
        value: { en: 'Gustavo de Lima — CDNTV', pt: 'Gustavo de Lima — CDNTV' },
      },
    ],
  },
  {
    command: 'stack',
    output: [
      {
        type: 'chips',
        value: {
          en: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux'],
          pt: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux'],
        },
      },
      {
        type: 'muted',
        value: {
          en: 'Redis · Nginx · SQL · Git · GitLab · CI/CD',
          pt: 'Redis · Nginx · SQL · Git · GitLab · CI/CD',
        },
      },
    ],
  },
  {
    command: 'focus',
    output: [
      {
        type: 'list',
        value: {
          en: ['REST APIs', 'Microservices', 'Troubleshooting', 'Infrastructure'],
          pt: ['APIs REST', 'Microservices', 'Troubleshooting', 'Infrastructure'],
        },
      },
    ],
  },
  {
    command: 'uname -a',
    output: [
      {
        type: 'text',
        value: {
          en: 'Linux · containers · services in production',
          pt: 'Linux · containers · serviços em produção',
        },
      },
      {
        type: 'muted',
        value: {
          en: 'Server administration, log analysis and monitoring',
          pt: 'Administração de servidores, análise de logs e monitoramento',
        },
      },
    ],
  },
];
