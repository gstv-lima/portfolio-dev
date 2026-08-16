import {
  Boxes,
  Code2,
  Container,
  Database,
  GitBranch,
  GitMerge,
  Layers,
  Network,
  Repeat,
  Server,
  Terminal,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { LocalizedText } from '@/i18n/types';

export type SkillCategory = 'linguagem' | 'framework' | 'infra' | 'dados' | 'processo';

export type Skill = {
  name: string;
  /** Descrição curta exibida no hover/foco */
  description: LocalizedText;
  /** Onde a tecnologia aparece no perfil profissional */
  usage: LocalizedText;
  category: SkillCategory;
  icon: LucideIcon;
};

export const categoryLabels: Record<SkillCategory, LocalizedText> = {
  linguagem: { en: 'Language', pt: 'Linguagem' },
  framework: { en: 'Frameworks', pt: 'Frameworks' },
  infra: { en: 'Infrastructure', pt: 'Infraestrutura' },
  dados: { en: 'Data & Cache', pt: 'Dados & Cache' },
  processo: { en: 'Process', pt: 'Processo' },
};

export const skills: Skill[] = [
  {
    name: 'Python',
    description: {
      en: 'Backend, automation and system integration',
      pt: 'Backend, automação e integração entre sistemas',
    },
    usage: {
      en: 'The foundation of the backend applications and integrations I build',
      pt: 'Base do desenvolvimento das aplicações backend e das integrações',
    },
    category: 'linguagem',
    icon: Code2,
  },
  {
    name: 'FastAPI',
    description: {
      en: 'REST APIs and microservices',
      pt: 'APIs REST e microserviços',
    },
    usage: {
      en: 'Building HTTP services and integration endpoints',
      pt: 'Construção de serviços HTTP e endpoints de integração',
    },
    category: 'framework',
    icon: Zap,
  },
  {
    name: 'Flask',
    description: {
      en: 'Web services and backend applications',
      pt: 'Serviços web e aplicações backend',
    },
    usage: {
      en: 'Maintaining and developing backend applications',
      pt: 'Manutenção e desenvolvimento de aplicações backend',
    },
    category: 'framework',
    icon: Layers,
  },
  {
    name: 'REST APIs',
    description: {
      en: 'HTTP contracts between services',
      pt: 'Contratos HTTP entre serviços',
    },
    usage: {
      en: 'Communication between microservices and integrations across systems',
      pt: 'Comunicação entre microserviços e integrações entre sistemas',
    },
    category: 'framework',
    icon: Network,
  },
  {
    name: 'Docker',
    description: {
      en: 'Containerization and service execution',
      pt: 'Containerização e execução de serviços',
    },
    usage: {
      en: 'Packaging and running applications in production',
      pt: 'Empacotamento e execução das aplicações em produção',
    },
    category: 'infra',
    icon: Container,
  },
  {
    name: 'Kubernetes',
    description: {
      en: 'Container orchestration',
      pt: 'Orquestração de containers',
    },
    usage: {
      en: 'Operating containerized applications',
      pt: 'Operação de aplicações containerizadas',
    },
    category: 'infra',
    icon: Boxes,
  },
  {
    name: 'Linux',
    description: {
      en: 'Administration, troubleshooting and operations',
      pt: 'Administração, troubleshooting e operação',
    },
    usage: {
      en: 'Server administration, log analysis and incident diagnosis',
      pt: 'Administração de servidores, análise de logs e diagnóstico de incidentes',
    },
    category: 'infra',
    icon: Terminal,
  },
  {
    name: 'Nginx',
    description: {
      en: 'Reverse proxy and HTTP delivery',
      pt: 'Proxy reverso e entrega HTTP',
    },
    usage: {
      en: 'Entry layer for services running on Linux',
      pt: 'Camada de entrada dos serviços em ambientes Linux',
    },
    category: 'infra',
    icon: Server,
  },
  {
    name: 'Redis',
    description: {
      en: 'Cache and in-memory data structures',
      pt: 'Cache e estruturas de dados em memória',
    },
    usage: {
      en: 'Supporting performance and shared state across services',
      pt: 'Suporte a performance e estado compartilhado entre serviços',
    },
    category: 'dados',
    icon: Repeat,
  },
  {
    name: 'SQLite',
    description: {
      en: 'Embedded, serverless relational database',
      pt: 'Banco de dados relacional embutido, sem servidor',
    },
    usage: {
      en: 'Lightweight persistence for prototypes, tests and local applications',
      pt: 'Persistência leve para protótipos, testes e aplicações locais',
    },
    category: 'dados',
    icon: Database,
  },
  {
    name: 'MySQL',
    description: {
      en: 'Open-source relational database',
      pt: 'Banco de dados relacional open-source',
    },
    usage: {
      en: 'Transactional data persistence in backend applications',
      pt: 'Persistência de dados transacionais em aplicações backend',
    },
    category: 'dados',
    icon: Database,
  },
  {
    name: 'PostgreSQL',
    description: {
      en: 'Advanced, extensible relational database',
      pt: 'Banco de dados relacional avançado e extensível',
    },
    usage: {
      en: 'Complex data persistence with JSON, full-text search and extensions',
      pt: 'Persistência de dados complexos com suporte a JSON, full-text search e extensões',
    },
    category: 'dados',
    icon: Database,
  },
  {
    name: 'Git',
    description: {
      en: 'Source control',
      pt: 'Versionamento de código',
    },
    usage: {
      en: 'Daily development and review workflow',
      pt: 'Fluxo diário de desenvolvimento e revisão',
    },
    category: 'processo',
    icon: GitBranch,
  },
  {
    name: 'GitLab',
    description: {
      en: 'Repositories, merge requests and pipelines',
      pt: 'Repositórios, merge requests e pipelines',
    },
    usage: {
      en: 'Collaboration and automation of the delivery cycle',
      pt: 'Colaboração e automação do ciclo de entrega',
    },
    category: 'processo',
    icon: GitMerge,
  },
  {
    name: 'CI/CD',
    description: {
      en: 'Build, test and deploy automation',
      pt: 'Automação de build, testes e deploy',
    },
    usage: {
      en: 'Continuous delivery of backend applications',
      pt: 'Entrega contínua das aplicações backend',
    },
    category: 'processo',
    icon: Workflow,
  },
];
