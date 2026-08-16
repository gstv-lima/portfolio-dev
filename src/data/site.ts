/**
 * Configuração central do portfólio.
 * Campos deixados como `null` não são renderizados — preencha quando tiver a URL real.
 */

export type NavItem = {
  id: string;
  label: string;
};

export const profile = {
  name: 'Gustavo de Lima',
  role: 'Desenvolvedor Backend Júnior',
  headline: ['Construindo sistemas.', 'Investigando problemas.', 'Mantendo serviços funcionando.'],
  tagline: 'Python, APIs, microserviços, Docker e Linux.',
  summary:
    'Desenvolvedor com experiência em Python, FastAPI, Flask, Docker e ambientes Linux, atuando no desenvolvimento de arquiteturas baseadas em microserviços, APIs REST e integrações entre sistemas. Possuo forte vivência em troubleshooting, debugging em produção, análise de infraestrutura e aplicações containerizadas, unindo desenvolvimento de software com conhecimento operacional para entregar soluções escaláveis, estáveis e eficientes.',
  location: null as string | null,
  terminalUser: 'gustavo',
  terminalHost: 'backend',
} as const;

export const contact = {
  email: 'gustavodelima1900@gmail.com',
  phone: '+55 (51) 99279-5987',
  /** Formato E.164, usado nos links tel: e wa.me */
  phoneRaw: '5551992795987',
  /** Preencha com a URL real do perfil. */
  github: 'https://github.com/gstv-lima' as string | null,
  /** Preencha com a URL real do perfil. */
  linkedin: 'https://www.linkedin.com/in/gustavo-de-lima-4615b224a/' as string | null,
};

export const navItems: NavItem[] = [
  { id: 'sobre', label: 'Sobre' },
  { id: 'stack', label: 'Stack' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'arquitetura', label: 'Arquitetura' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'contato', label: 'Contato' },
];

/** Painel puramente visual do hero. Não representa monitoramento real. */
export const systemStatus = [
  { label: 'API', state: 'ONLINE' },
  { label: 'REDIS', state: 'ONLINE' },
  { label: 'DOCKER', state: 'RUNNING' },
  { label: 'LINUX', state: 'ACTIVE' },
] as const;
