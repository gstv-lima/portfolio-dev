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

export type SkillCategory = 'linguagem' | 'framework' | 'infra' | 'dados' | 'processo';

export type Skill = {
  name: string;
  /** Descrição curta exibida no hover/foco */
  description: string;
  /** Onde a tecnologia aparece no perfil profissional */
  usage: string;
  category: SkillCategory;
  icon: LucideIcon;
};

export const categoryLabels: Record<SkillCategory, string> = {
  linguagem: 'Linguagem',
  framework: 'Frameworks',
  infra: 'Infraestrutura',
  dados: 'Dados & Cache',
  processo: 'Processo',
};

export const skills: Skill[] = [
  {
    name: 'Python',
    description: 'Backend, automação e integração entre sistemas',
    usage: 'Base do desenvolvimento das aplicações backend e das integrações',
    category: 'linguagem',
    icon: Code2,
  },
  {
    name: 'FastAPI',
    description: 'APIs REST e microserviços',
    usage: 'Construção de serviços HTTP e endpoints de integração',
    category: 'framework',
    icon: Zap,
  },
  {
    name: 'Flask',
    description: 'Serviços web e aplicações backend',
    usage: 'Manutenção e desenvolvimento de aplicações backend',
    category: 'framework',
    icon: Layers,
  },
  {
    name: 'APIs REST',
    description: 'Contratos HTTP entre serviços',
    usage: 'Comunicação entre microserviços e integrações entre sistemas',
    category: 'framework',
    icon: Network,
  },
  {
    name: 'Docker',
    description: 'Containerização e execução de serviços',
    usage: 'Empacotamento e execução das aplicações em produção',
    category: 'infra',
    icon: Container,
  },
  {
    name: 'Kubernetes',
    description: 'Orquestração de containers',
    usage: 'Operação de aplicações containerizadas',
    category: 'infra',
    icon: Boxes,
  },
  {
    name: 'Linux',
    description: 'Administração, troubleshooting e operação',
    usage: 'Administração de servidores, análise de logs e diagnóstico de incidentes',
    category: 'infra',
    icon: Terminal,
  },
  {
    name: 'Nginx',
    description: 'Proxy reverso e entrega HTTP',
    usage: 'Camada de entrada dos serviços em ambientes Linux',
    category: 'infra',
    icon: Server,
  },
  {
    name: 'Redis',
    description: 'Cache e estruturas de dados em memória',
    usage: 'Suporte a performance e estado compartilhado entre serviços',
    category: 'dados',
    icon: Repeat,
  },
  {
    name: 'SQLite',
    description: 'Banco de dados relacional embutido, sem servidor',
    usage: 'Persistência leve para protótipos, testes e aplicações locais',
    category: 'dados',
    icon: Database,
  },
  {
    name: 'MySQL',
    description: 'Banco de dados relacional open-source',
    usage: 'Persistência de dados transacionais em aplicações backend',
    category: 'dados',
    icon: Database,
  },
  {
    name: 'PostgreSQL',
    description: 'Banco de dados relacional avançado e extensível',
    usage: 'Persistência de dados complexos com suporte a JSON, full-text search e extensões',
    category: 'dados',
    icon: Database,
  },
  {
    name: 'Git',
    description: 'Versionamento de código',
    usage: 'Fluxo diário de desenvolvimento e revisão',
    category: 'processo',
    icon: GitBranch,
  },
  {
    name: 'GitLab',
    description: 'Repositórios, merge requests e pipelines',
    usage: 'Colaboração e automação do ciclo de entrega',
    category: 'processo',
    icon: GitMerge,
  },
  {
    name: 'CI/CD',
    description: 'Automação de build, testes e deploy',
    usage: 'Entrega contínua das aplicações backend',
    category: 'processo',
    icon: Workflow,
  },
];
