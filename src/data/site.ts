import type { LocalizedList, LocalizedText } from '@/i18n/types';

/**
 * Configuração central do portfólio.
 * Campos deixados como `null` não são renderizados — preencha quando tiver a URL real.
 * Textos com `{ en, pt }` aparecem no idioma selecionado.
 */

export type NavItem = {
  id: string;
  label: LocalizedText;
};

export const profile = {
  name: 'Gustavo de Lima',
  role: {
    en: 'Junior Backend Developer',
    pt: 'Desenvolvedor Backend Júnior',
  } satisfies LocalizedText,
  headline: {
    en: ['Building systems.', 'Investigating problems.', 'Keeping services running.'],
    pt: [
      'Construindo sistemas.',
      'Investigando problemas.',
      'Mantendo serviços funcionando.',
    ],
  } satisfies LocalizedList,
  tagline: {
    en: 'Python, APIs, microservices, Docker and Linux.',
    pt: 'Python, APIs, microserviços, Docker e Linux.',
  } satisfies LocalizedText,
  summary: {
    en: 'Developer experienced with Python, FastAPI, Flask, Docker and Linux environments, working on architectures based on microservices, REST APIs and integrations between systems. I have solid experience in troubleshooting, production debugging, infrastructure analysis and containerized applications, combining software development with operational knowledge to deliver scalable, stable and efficient solutions.',
    pt: 'Desenvolvedor com experiência em Python, FastAPI, Flask, Docker e ambientes Linux, atuando no desenvolvimento de arquiteturas baseadas em microserviços, APIs REST e integrações entre sistemas. Possuo forte vivência em troubleshooting, debugging em produção, análise de infraestrutura e aplicações containerizadas, unindo desenvolvimento de software com conhecimento operacional para entregar soluções escaláveis, estáveis e eficientes.',
  } satisfies LocalizedText,
  location: null as LocalizedText | null,
  terminalUser: 'gustavo',
  terminalHost: 'backend',
};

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
  { id: 'sobre', label: { en: 'About', pt: 'Sobre' } },
  { id: 'stack', label: { en: 'Stack', pt: 'Stack' } },
  { id: 'experiencia', label: { en: 'Experience', pt: 'Experiência' } },
  { id: 'arquitetura', label: { en: 'Architecture', pt: 'Arquitetura' } },
  { id: 'projetos', label: { en: 'Projects', pt: 'Projetos' } },
  { id: 'contato', label: { en: 'Contact', pt: 'Contato' } },
];

/** Painel puramente visual do hero. Não representa monitoramento real. */
export const systemStatus = [
  { label: 'API', state: 'ONLINE' },
  { label: 'REDIS', state: 'ONLINE' },
  { label: 'DOCKER', state: 'RUNNING' },
  { label: 'LINUX', state: 'ACTIVE' },
] as const;
