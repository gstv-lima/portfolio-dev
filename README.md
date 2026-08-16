# Portfólio — Gustavo de Lima

Portfólio pessoal de desenvolvedor backend, com estética de terminal,
observabilidade e infraestrutura. Inglês e português, temas claro e escuro.

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 3
- Motion (`motion/react`)
- Lucide React

## Rodando o projeto

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção em dist/
npm run preview  # serve o build local
```

Requer Node.js 18+ e npm. Se o `npm` não estiver instalado:

```bash
sudo apt install npm
```

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data/` — nenhum texto profissional está fixo em componentes.
Cada texto traduzível é um objeto `{ en, pt }`; veja [Idiomas](#idiomas-inglês--português).

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/site.ts` | Nome, cargo, headline, resumo, contato e itens da navbar |
| `src/data/skills.ts` | Tecnologias, descrição e onde cada uma é usada |
| `src/data/experience.ts` | Cargos, períodos e atividades da timeline |
| `src/data/projects.ts` | Projetos e serviços |
| `src/data/education.ts` | Formação e idiomas |
| `src/data/architecture.ts` | Camadas do diagrama de fluxo e princípios de trabalho |
| `src/data/terminal.ts` | Comandos e saídas do terminal interativo |
| `src/i18n/ui.ts` | Strings de interface (títulos de seção, botões, aria-labels) |

### Comportamento com campos vazios

- `contact.github` e `contact.linkedin` em `src/data/site.ts` aceitam `null`.
  Enquanto forem `null`, os links não são renderizados e a seção de contato indica isso.
- Cards em `src/data/projects.ts` com `placeholder: true` viram slots vazios —
  moldura tracejada, sem afirmar nada. Remova a flag ao inserir um projeto real.

## Rodando com Docker

Não precisa de Node nem npm instalados na máquina — só Docker.

```bash
./scripts/dev.sh up      # builda a imagem (se preciso) e sobe em http://localhost:8080
./scripts/dev.sh logs    # acompanha os logs
./scripts/dev.sh status  # mostra o estado do container
./scripts/dev.sh down    # para e remove o container
```

Outros comandos: `restart`, `open` (abre no navegador padrão), e `up --build`
para forçar rebuild da imagem mesmo com cache. A porta é configurável:

```bash
PORT=3000 ./scripts/dev.sh up
```

### O que o script faz

`scripts/dev.sh` é uma casca fina sobre `docker compose` (ou `docker-compose`,
detecta qual está disponível): valida que o Docker está instalado e rodando,
builda a imagem, sobe o container e espera o healthcheck antes de reportar a
URL. Sem Docker, ele para com uma mensagem explicando o que falta — não tenta
instalar nada por conta própria.

### Arquitetura da imagem

Build multi-stage em [Dockerfile](Dockerfile):

1. **`build`** (`node:20-alpine`) — `npm ci` + `npm run build`, gera `dist/`.
2. **`runtime`** (`nginx:1.27-alpine`) — serve só o `dist/` gerado; o Node e o
   `node_modules` não vão para a imagem final.

A imagem final roda como usuário não-root, expõe a porta 8080 (não a 80 —
portas abaixo de 1024 exigem root no Linux) e tem `HEALTHCHECK` embutido.

O Nginx, configurado em [docker/nginx.conf](docker/nginx.conf), trata a página
como SPA (qualquer rota cai em `index.html`), aplica cache imutável de 1 ano
nos assets com hash do Vite, `no-cache` no `index.html` — para sempre buscar a
lista de assets atual — e injeta headers de segurança básicos
(`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) via
[docker/security-headers.conf](docker/security-headers.conf), incluído em cada
`location` porque `add_header` no Nginx não herda do bloco pai quando a
`location` já define o seu próprio.

### Sem Docker

Sem containers, o fluxo é o mesmo `npm install && npm run dev` da seção
"Rodando o projeto" — o Docker é opcional, não obrigatório.

## Idiomas (inglês / português)

**Inglês é o idioma principal e o padrão** — quem chega pela primeira vez vê o site
em inglês, independentemente do idioma do navegador. Português é a alternativa,
acessível pelo botão `EN`/`PT` na navbar, ao lado do botão de tema.

- **Ordem de decisão**: escolha salva em `localStorage` > inglês.
- O script inline do `index.html` define `<html lang>` antes do primeiro paint.
- Trocar de idioma atualiza também `document.title` e a `meta description`.
- O rótulo do botão fica sempre no idioma de destino (`Mudar para português` /
  `Switch to English`), para ser reconhecível em qualquer estado.

### Onde ficam os textos

| Camada | Arquivo | Conteúdo |
| --- | --- | --- |
| Interface | `src/i18n/ui.ts` | Títulos de seção, botões, rótulos, `aria-label` |
| Conteúdo | `src/data/*.ts` | Currículo, stack, projetos, formação |

Textos traduzíveis são objetos `{ en, pt }` (`LocalizedText`) ou `{ en: [], pt: [] }`
(`LocalizedList`). Nos componentes:

```tsx
const { t, tList } = useLocale();

t(experience.role);        // string do idioma atual
tList(experience.tags);    // string[] do idioma atual
```

**Para adicionar um idioma**: acrescente o código em `Locale` e `LOCALES`
([src/i18n/types.ts](src/i18n/types.ts)) — o TypeScript passa a apontar todos os
objetos que ainda não têm a nova chave.

**Para trocar o idioma padrão**: altere `DEFAULT_LOCALE` em `src/i18n/types.ts`,
o fallback no script inline do `index.html` e o `lang` da tag `<html>`.

## Temas (claro / escuro)

O tema é controlado por `data-theme="dark" | "light"` no elemento `<html>`.

- **Ordem de decisão**: escolha salva em `localStorage` > `prefers-color-scheme` > escuro.
- Um script inline no `index.html` aplica o tema **antes do primeiro paint**, evitando flash.
- Enquanto não houver escolha manual, a página acompanha mudanças na preferência do sistema.
- Botão de troca no canto direito da navbar (desktop e mobile).

### Como as cores funcionam

Não existem variantes `dark:` nos componentes. Todas as cores são tokens RGB
definidos em [src/index.css](src/index.css) e expostos ao Tailwind em
[tailwind.config.js](tailwind.config.js) via `rgb(var(--token) / <alpha-value>)`.
Trocar de tema troca só os valores dos tokens.

| Token | Papel |
| --- | --- |
| `--bg-950` … `--bg-600` | Superfícies, do fundo da página aos níveis elevados |
| `--ink`, `--ink-muted`, `--ink-faint` | Hierarquia de texto |
| `--accent`, `--accent-soft`, `--accent-deep` | Cor de destaque (verde) |
| `--signal`, `--signal-soft` | Cor secundária (azul) |
| `--hair` | Bordas e preenchimentos sutis — branco no escuro, quase preto no claro |

`--hair` é o que permite escrever `border-hair/[0.07]` uma única vez e obter uma
hairline correta nos dois temas.

**Para forçar apenas o tema escuro**: remova o `<script>` de tema do `index.html`,
fixe `data-theme="dark"` na tag `<html>` e remova `<ThemeToggle />` do
[src/components/Navbar.tsx](src/components/Navbar.tsx).

## Fundo animado do hero (Waves)

O fundo do hero usa o componente [Waves](https://reactbits.dev/backgrounds/waves)
do React Bits (variante JS-CSS), em
[src/components/Waves/](src/components/Waves/). Não tem dependências externas.

As cores acompanham o tema, definidas em
[src/components/AmbientBackground.tsx](src/components/AmbientBackground.tsx):

| Tema | Linhas | Fundo |
| --- | --- | --- |
| Escuro | brancas, `rgba(255,255,255,0.17)` | preto `#06080b` |
| Claro | escuras, `rgba(13,20,30,0.14)` | branco `#ffffff` |

A opacidade das linhas é o que mantém o texto do hero legível — aumente os
valores para um fundo mais marcado.

### Alterações em relação ao source do registry

- Portado para TypeScript (o projeto é `strict`).
- `console.log('Waves mounted')` removido.
- Escala por `devicePixelRatio` — o original renderiza borrado em telas retina.
- Loop pausado via `IntersectionObserver` quando o hero sai da viewport e via
  `visibilitychange` quando a aba vai para segundo plano.
- `prefers-reduced-motion`: desenha um quadro estático e não inicia o loop.
- `touchmove` registrado como `passive` (o handler não chama `preventDefault`).
- Posição do container atualizada no scroll, senão a interação com o cursor
  desalinha conforme a página rola.
- Pseudo-elemento `.waves::before` descartado: o CSS do registry era inválido
  (`calc(var(-0.5rem) …)`) e pintava um ponto fixo `#160000`.

## Estrutura

```
src/
  components/   Componentes reutilizáveis (Button, GlassCard, Terminal, Waves, ...)
  sections/     Seções da página (Hero, About, Skills, ...)
  data/         Conteúdo configurável
  hooks/        useActiveSection, useMediaQuery, useTheme
  i18n/         Store de idioma, tipos e strings de interface
  lib/          Variantes do Motion e utilitários
```

## Decisões técnicas

- Animações restritas a `opacity` e `transform` para manter a composição na GPU.
- `prefers-reduced-motion` respeitado em CSS e nos componentes com animação contínua
  (terminal, conectores da arquitetura, parallax do hero).
- Seção ativa da navbar via `IntersectionObserver`, sem listener de scroll por frame.
- Efeito de parallax do fundo desativado em telas pequenas.
- Sem WebGL e sem bibliotecas de animação além do Motion.
- Um único canvas na página (fundo do hero), com o loop pausado fora da viewport,
  com a aba em segundo plano e sob `prefers-reduced-motion`.
- Tema por CSS variables: trocar de tema não re-renderiza a árvore React nem duplica classes.
- Estado de tema e idioma em stores de módulo com `useSyncExternalStore` — todos os
  componentes leem a mesma fonte, sem `useState` duplicado.
- i18n sem dependência externa: `Record<Locale, string>` resolvido em tempo de render,
  sem bundle por idioma nem carregamento assíncrono de dicionário.

## Acessibilidade

- HTML semântico com landmarks e headings hierárquicos.
- Link "pular para o conteúdo" e foco visível global.
- Cards de skill e itens da timeline operáveis por teclado.
- Estados expandidos com `aria-expanded` / `aria-controls`.
- Painel de status do hero é decorativo e marcado como tal.
- `<html lang>` acompanha o idioma selecionado.
