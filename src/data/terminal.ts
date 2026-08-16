export type TerminalCommand = {
  /** Comando digitado após o prompt */
  command: string;
  /** Linhas de saída. Strings simples ou chips agrupados. */
  output: TerminalOutput[];
};

export type TerminalOutput =
  | { type: 'text'; value: string }
  | { type: 'muted'; value: string }
  | { type: 'chips'; value: string[] }
  | { type: 'list'; value: string[] };

export const terminalCommands: TerminalCommand[] = [
  {
    command: 'whoami',
    output: [
      { type: 'text', value: 'Desenvolvedor Backend' },
      { type: 'muted', value: 'Gustavo de Lima — CDNTV' },
    ],
  },
  {
    command: 'stack',
    output: [
      { type: 'chips', value: ['Python', 'FastAPI', 'Flask', 'Docker', 'Linux'] },
      { type: 'muted', value: 'Redis · Nginx · SQL · Git · GitLab · CI/CD' },
    ],
  },
  {
    command: 'focus',
    output: [
      {
        type: 'list',
        value: ['APIs REST', 'Microservices', 'Troubleshooting', 'Infrastructure'],
      },
    ],
  },
  {
    command: 'uname -a',
    output: [
      { type: 'text', value: 'Linux · containers · serviços em produção' },
      { type: 'muted', value: 'Administração de servidores, análise de logs e monitoramento' },
    ],
  },
];
