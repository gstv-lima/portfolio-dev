import type { LocalizedText } from '@/i18n/types';

/**
 * Strings de interface (títulos de seção, botões, rótulos, aria-labels).
 * O conteúdo profissional — currículo, stack, projetos — fica em `src/data/`.
 */

export const meta = {
  title: {
    en: 'Gustavo de Lima — Backend Developer',
    pt: 'Gustavo de Lima — Desenvolvedor Backend',
  },
  description: {
    en: 'Backend developer experienced with Python, FastAPI, Flask, Docker and Linux environments. REST APIs, microservices, system integrations and production troubleshooting.',
    pt: 'Desenvolvedor backend com experiência em Python, FastAPI, Flask, Docker e ambientes Linux. APIs REST, microserviços, integrações e troubleshooting em produção.',
  },
} satisfies Record<string, LocalizedText>;

export const nav = {
  ariaLabel: { en: 'Main navigation', pt: 'Navegação principal' },
  openMenu: { en: 'Open menu', pt: 'Abrir menu' },
  closeMenu: { en: 'Close menu', pt: 'Fechar menu' },
  skipToContent: { en: 'Skip to content', pt: 'Pular para o conteúdo' },
  backToTop: { en: 'Back to top', pt: 'Voltar ao topo' },
  toLight: { en: 'Switch to light theme', pt: 'Ativar tema claro' },
  toDark: { en: 'Switch to dark theme', pt: 'Ativar tema escuro' },
  toPortuguese: { en: 'Mudar para português', pt: 'Mudar para português' },
  toEnglish: { en: 'Switch to English', pt: 'Switch to English' },
} satisfies Record<string, LocalizedText>;

export const hero = {
  presentation: { en: 'Introduction', pt: 'Apresentação' },
  viewExperience: { en: 'View experience', pt: 'Ver experiência' },
  getInTouch: { en: 'Get in touch', pt: 'Entrar em contato' },
  scroll: { en: 'scroll', pt: 'scroll' },
  scrollHint: { en: 'Go to the about section', pt: 'Ir para a seção sobre' },
} satisfies Record<string, LocalizedText>;

export const status = {
  heading: { en: 'System status', pt: 'System status' },
  badge: { en: 'demo', pt: 'demo' },
  note: {
    en: 'Illustrative panel — it represents the kind of environment I work in.',
    pt: 'Painel ilustrativo — representa o tipo de ambiente com que trabalho.',
  },
} satisfies Record<string, LocalizedText>;

export const terminal = {
  outputLabel: { en: 'Terminal output', pt: 'Saída do terminal' },
  run: { en: 'run', pt: 'run' },
} satisfies Record<string, LocalizedText>;

export const about = {
  eyebrow: { en: '01 / profile', pt: '01 / perfil' },
  title: {
    en: 'Backend built on an operations background',
    pt: 'Backend com base operacional',
  },
  description: {
    en: 'I started out running infrastructure and resolving incidents; today I write the backend that runs on it. That combination shapes how I build: thinking about execution, failure and observation, not just code.',
    pt: 'Comecei operando infraestrutura e resolvendo incidentes; hoje escrevo o backend que roda nela. Essa combinação define como desenvolvo: pensando em execução, falha e observação, não só em código.',
  },
  statFocus: { en: 'Focus', pt: 'Foco' },
  statFocusValue: { en: 'Backend', pt: 'Backend' },
  statBase: { en: 'Base', pt: 'Base' },
  statBaseValue: { en: 'Linux', pt: 'Linux' },
  statLanguages: { en: 'Languages', pt: 'Idiomas' },
  statLanguagesValue: { en: 'PT · EN', pt: 'PT · EN' },
} satisfies Record<string, LocalizedText>;

export const skillsSection = {
  eyebrow: { en: '02 / stack', pt: '02 / stack' },
  title: {
    en: 'Technologies I work with day to day',
    pt: 'Tecnologias que uso no dia a dia',
  },
  description: {
    en: 'Hover or tab through each technology to see where it shows up in my work.',
    pt: 'Passe o mouse ou navegue por teclado em cada tecnologia para ver onde ela aparece no meu trabalho.',
  },
  filterLabel: {
    en: 'Filter technologies by category',
    pt: 'Filtrar tecnologias por categoria',
  },
  all: { en: 'All', pt: 'Todas' },
} satisfies Record<string, LocalizedText>;

export const experienceSection = {
  eyebrow: { en: '03 / track record', pt: '03 / trajetória' },
  title: { en: 'Professional experience', pt: 'Experiência profissional' },
  description: {
    en: 'From network operations to backend development, inside the same company. Click each role to see the work.',
    pt: 'Da operação de rede ao desenvolvimento backend, dentro da mesma empresa. Clique em cada cargo para ver as atividades.',
  },
  current: { en: 'current', pt: 'atual' },
} satisfies Record<string, LocalizedText>;

export const architectureSection = {
  eyebrow: { en: '04 / architecture', pt: '04 / arquitetura' },
  title: {
    en: 'How a request travels through the system',
    pt: 'Como uma requisição atravessa o sistema',
  },
  description: {
    en: 'The path I follow day to day: from the API consumer down to the Linux host running the containers.',
    pt: 'O caminho que acompanho no dia a dia: do consumidor da API até o host Linux que executa os containers.',
  },
  layersLabel: {
    en: 'Layers of a request flow',
    pt: 'Camadas do fluxo de uma requisição',
  },
  selectedLayer: { en: 'Selected layer', pt: 'Camada selecionada' },
  layerHint: {
    en: 'Hover or tab through the layers to see the role of each one in the flow.',
    pt: 'Passe o mouse ou navegue pelas camadas para ver o papel de cada uma no fluxo.',
  },
} satisfies Record<string, LocalizedText>;

export const projectsSection = {
  eyebrow: { en: '05 / projects', pt: '05 / projetos' },
  title: { en: 'Projects and services', pt: 'Projetos e serviços' },
  description: {
    en: 'Space reserved for personal projects and published services.',
    pt: 'Espaço reservado para projetos pessoais e serviços publicados.',
  },
  placeholderTitle: { en: 'Project / Service', pt: 'Projeto / Serviço' },
  placeholderMeta: {
    en: 'Description · Technologies · GitHub',
    pt: 'Descrição · Tecnologias · GitHub',
  },
  placeholderSlot: { en: 'open slot', pt: 'slot disponível' },
  emptyNoteBefore: {
    en: 'The cards above are empty slots. Fill in',
    pt: 'Os cards acima são slots vazios. Preencha',
  },
  emptyNoteAfter: {
    en: 'with real projects and remove the placeholder flag.',
    pt: 'com projetos reais e remova a flag placeholder.',
  },
  repoOf: { en: 'GitHub repository for', pt: 'Repositório no GitHub de' },
  open: { en: 'Open', pt: 'Abrir' },
} satisfies Record<string, LocalizedText>;

export const educationSection = {
  eyebrow: { en: '06 / foundation', pt: '06 / base' },
  title: { en: 'Education and languages', pt: 'Formação e idiomas' },
  education: { en: 'Education', pt: 'Formação' },
  languages: { en: 'Languages', pt: 'Idiomas' },
} satisfies Record<string, LocalizedText>;

export const contactSection = {
  eyebrow: { en: '07 / contact', pt: '07 / contato' },
  title: { en: "Let's talk", pt: 'Vamos conversar' },
  description: {
    en: 'Open to opportunities in backend development, infrastructure and system integration.',
    pt: 'Disponível para oportunidades em desenvolvimento backend, infraestrutura e integração entre sistemas.',
  },
  email: { en: 'Email', pt: 'Email' },
  phone: { en: 'Phone', pt: 'Telefone' },
  copy: { en: 'Copy', pt: 'Copiar' },
  copied: { en: 'Copied', pt: 'Copiado' },
  missingBefore: { en: 'not configured yet. Add the URL in', pt: 'ainda não configurado. Adicione a URL em' },
  and: { en: 'and', pt: 'e' },
} satisfies Record<string, LocalizedText>;
