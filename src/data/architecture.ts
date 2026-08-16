import {
  Container,
  Database,
  Globe,
  Server,
  Terminal,
  Boxes,
  type LucideIcon,
} from 'lucide-react';
import type { LocalizedText } from '@/i18n/types';

export type ArchNode = {
  id: string;
  label: string;
  caption: LocalizedText;
  detail: LocalizedText;
  icon: LucideIcon;
};

/** Camadas do fluxo de uma requisição, de cima para baixo. */
export const architectureNodes: ArchNode[] = [
  {
    id: 'client',
    label: 'Client',
    caption: { en: 'API consumer', pt: 'Consumidor da API' },
    detail: {
      en: 'Applications and systems that consume the exposed endpoints.',
      pt: 'Aplicações e sistemas que consomem os endpoints expostos.',
    },
    icon: Globe,
  },
  {
    id: 'api',
    label: 'API',
    caption: { en: 'FastAPI · Flask · Nginx', pt: 'FastAPI · Flask · Nginx' },
    detail: {
      en: 'HTTP layer: REST contracts, input validation and routing.',
      pt: 'Camada HTTP: contratos REST, validação de entrada e roteamento.',
    },
    icon: Server,
  },
  {
    id: 'microservice',
    label: 'Microservice',
    caption: { en: 'Business logic', pt: 'Regra de negócio' },
    detail: {
      en: 'Independent services with a bounded responsibility and integrations between systems.',
      pt: 'Serviços independentes com responsabilidade delimitada e integrações entre sistemas.',
    },
    icon: Boxes,
  },
  {
    id: 'data',
    label: 'Redis / Database',
    caption: { en: 'Cache and persistence', pt: 'Cache e persistência' },
    detail: {
      en: 'Application state: in-memory cache and relational data via SQL.',
      pt: 'Estado da aplicação: cache em memória e dados relacionais via SQL.',
    },
    icon: Database,
  },
  {
    id: 'docker',
    label: 'Docker',
    caption: { en: 'Containerization', pt: 'Containerização' },
    detail: {
      en: 'Each service packaged and run in an isolated, reproducible way.',
      pt: 'Cada serviço empacotado e executado de forma isolada e reprodutível.',
    },
    icon: Container,
  },
  {
    id: 'linux',
    label: 'Linux',
    caption: { en: 'Host and operations', pt: 'Host e operação' },
    detail: {
      en: 'Servers, services, log analysis and incident diagnosis.',
      pt: 'Servidores, serviços, análise de logs e diagnóstico de incidentes.',
    },
    icon: Terminal,
  },
];

/** Princípios de trabalho — texto derivado da experiência descrita no currículo. */
export const workPrinciples: { title: LocalizedText; body: LocalizedText }[] = [
  {
    title: { en: 'From symptom to cause', pt: 'Do sintoma à causa' },
    body: {
      en: 'Troubleshooting guided by logs and observed behavior, until the real origin of the problem is found.',
      pt: 'Troubleshooting guiado por logs e comportamento observado, até identificar a origem real do problema.',
    },
  },
  {
    title: { en: 'Isolated services', pt: 'Serviços isolados' },
    body: {
      en: 'Microservices with clear responsibilities, integrated through REST APIs.',
      pt: 'Microserviços com responsabilidades claras e integração via APIs REST.',
    },
  },
  {
    title: { en: 'Reproducible environment', pt: 'Ambiente reprodutível' },
    body: {
      en: 'Containers and Linux as the standard execution base, from development to production.',
      pt: 'Containers e Linux como base padrão de execução, do desenvolvimento à produção.',
    },
  },
  {
    title: { en: 'Continuous visibility', pt: 'Visibilidade contínua' },
    body: {
      en: 'Monitoring applications and infrastructure as part of the routine, not only during incidents.',
      pt: 'Monitoramento de aplicações e infraestrutura como parte da rotina, não só durante incidentes.',
    },
  },
];
