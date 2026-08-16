import {
  Container,
  Database,
  Globe,
  Server,
  Terminal,
  Boxes,
  type LucideIcon,
} from 'lucide-react';

export type ArchNode = {
  id: string;
  label: string;
  caption: string;
  detail: string;
  icon: LucideIcon;
};

/** Camadas do fluxo de uma requisição, de cima para baixo. */
export const architectureNodes: ArchNode[] = [
  {
    id: 'client',
    label: 'Client',
    caption: 'Consumidor da API',
    detail: 'Aplicações e sistemas que consomem os endpoints expostos.',
    icon: Globe,
  },
  {
    id: 'api',
    label: 'API',
    caption: 'FastAPI · Flask · Nginx',
    detail: 'Camada HTTP: contratos REST, validação de entrada e roteamento.',
    icon: Server,
  },
  {
    id: 'microservice',
    label: 'Microservice',
    caption: 'Regra de negócio',
    detail: 'Serviços independentes com responsabilidade delimitada e integrações entre sistemas.',
    icon: Boxes,
  },
  {
    id: 'data',
    label: 'Redis / Database',
    caption: 'Cache e persistência',
    detail: 'Estado da aplicação: cache em memória e dados relacionais via SQL.',
    icon: Database,
  },
  {
    id: 'docker',
    label: 'Docker',
    caption: 'Containerização',
    detail: 'Cada serviço empacotado e executado de forma isolada e reprodutível.',
    icon: Container,
  },
  {
    id: 'linux',
    label: 'Linux',
    caption: 'Host e operação',
    detail: 'Servidores, serviços, análise de logs e diagnóstico de incidentes.',
    icon: Terminal,
  },
];

/** Princípios de trabalho — texto derivado da experiência descrita no currículo. */
export const workPrinciples = [
  {
    title: 'Do sintoma à causa',
    body: 'Troubleshooting guiado por logs e comportamento observado, até identificar a origem real do problema.',
  },
  {
    title: 'Serviços isolados',
    body: 'Microserviços com responsabilidades claras e integração via APIs REST.',
  },
  {
    title: 'Ambiente reprodutível',
    body: 'Containers e Linux como base padrão de execução, do desenvolvimento à produção.',
  },
  {
    title: 'Visibilidade contínua',
    body: 'Monitoramento de aplicações e infraestrutura como parte da rotina, não só durante incidentes.',
  },
];
