# Portfólio — Gustavo de Lima

Portfólio pessoal de desenvolvedor backend. Interface dark com estética de terminal,
observabilidade e infraestrutura.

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

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/site.ts` | Nome, cargo, headline, resumo, contato e itens da navbar |
| `src/data/skills.ts` | Tecnologias, descrição e onde cada uma é usada |
| `src/data/experience.ts` | Cargos, períodos e atividades da timeline |
| `src/data/projects.ts` | Projetos (atualmente slots vazios) |
| `src/data/education.ts` | Formação e idiomas |
| `src/data/architecture.ts` | Camadas do diagrama de fluxo e princípios de trabalho |
| `src/data/terminal.ts` | Comandos e saídas do terminal interativo |

### Campos a preencher

- `contact.github` e `contact.linkedin` em `src/data/site.ts` estão como `null`.
  Enquanto forem `null`, os links não são renderizados e a seção de contato indica isso.
- `src/data/projects.ts` contém três slots com `placeholder: true`. Substitua por
  projetos reais e remova a flag.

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

## Estrutura

```
src/
  components/   Componentes reutilizáveis (Button, GlassCard, Terminal, ...)
  sections/     Seções da página (Hero, About, Skills, ...)
  data/         Conteúdo configurável
  hooks/        useActiveSection, useMediaQuery, useTheme
  lib/          Variantes do Motion e utilitários
```

## Decisões técnicas

- Animações restritas a `opacity` e `transform` para manter a composição na GPU.
- `prefers-reduced-motion` respeitado em CSS e nos componentes com animação contínua
  (terminal, conectores da arquitetura, parallax do hero).
- Seção ativa da navbar via `IntersectionObserver`, sem listener de scroll por frame.
- Efeito de parallax do fundo desativado em telas pequenas.
- Sem canvas, WebGL ou bibliotecas de animação adicionais.
- Tema por CSS variables: trocar de tema não re-renderiza a árvore React nem duplica classes.

## Acessibilidade

- HTML semântico com landmarks e headings hierárquicos.
- Link "pular para o conteúdo" e foco visível global.
- Cards de skill e itens da timeline operáveis por teclado.
- Estados expandidos com `aria-expanded` / `aria-controls`.
- Painel de status do hero é decorativo e marcado como tal.
