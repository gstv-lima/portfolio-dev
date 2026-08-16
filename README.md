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

## Estrutura

```
src/
  components/   Componentes reutilizáveis (Button, GlassCard, Terminal, ...)
  sections/     Seções da página (Hero, About, Skills, ...)
  data/         Conteúdo configurável
  hooks/        useActiveSection, useMediaQuery
  lib/          Variantes do Motion e utilitários
```

## Decisões técnicas

- Animações restritas a `opacity` e `transform` para manter a composição na GPU.
- `prefers-reduced-motion` respeitado em CSS e nos componentes com animação contínua
  (terminal, conectores da arquitetura, parallax do hero).
- Seção ativa da navbar via `IntersectionObserver`, sem listener de scroll por frame.
- Efeito de parallax do fundo desativado em telas pequenas.
- Sem canvas, WebGL ou bibliotecas de animação adicionais.

## Acessibilidade

- HTML semântico com landmarks e headings hierárquicos.
- Link "pular para o conteúdo" e foco visível global.
- Cards de skill e itens da timeline operáveis por teclado.
- Estados expandidos com `aria-expanded` / `aria-controls`.
- Painel de status do hero é decorativo e marcado como tal.
