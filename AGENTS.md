# Padrões do projeto LF DevLabs

Estas regras se aplicam a todo o repositório.

## Objetivo e escopo

- Site institucional de engenharia de software para os mercados nacional e internacional; domínio oficial: `https://lfdevlabs.com`.
- Não invente clientes, depoimentos, resultados, métricas, equipe ou dados além dos oficiais listados abaixo.

## Informações oficiais da marca

Centralize estes dados em `src/utils/site.ts`. Não crie canais, preços ou condições paralelos.

- Marca: LF DevLabs
- Nome na identidade visual: LFDevLabs
- Slogan: Engineering the future.
- Site: `https://lfdevlabs.com`
- E-mail: `contato@leonardoferreiradev.com.br`
- WhatsApp: `https://wa.me/5533999200200`
- Upwork: `https://www.upwork.com/freelancers/~012d3cb32da83047ff`
- País: Brasil
- Idioma padrão: inglês
- Idiomas: inglês e português brasileiro

O endereço do Upwork é o perfil profissional do fundador, usado como canal para clientes internacionais. Não apresente esse perfil como uma agência da LF DevLabs cadastrada no Upwork. Não exiba valor por hora. Quando a conversa começa no Upwork, mensagens, contrato e pagamento permanecem na plataforma. Não associe esse perfil ao schema da organização (`sameAs`). O JSON-LD institucional pode incluir o e-mail.

Oferta Play, SPB e Agroger são projetos dos quais o fundador participou profissionalmente. Não afirme que foram desenvolvidos integralmente pela LF DevLabs. Não invente descrição, segmento, tecnologias, responsabilidades, resultados ou imagens. Publique material visual apenas quando a publicação estiver autorizada. A estrutura fica em `src/data/experience.ts`.

## Stack e arquitetura

- Use Next.js App Router, TypeScript estrito, Styled Components, Motion, Lucide React e next-intl. Não adicione Tailwind CSS.
- No Next.js 16, o encaminhamento de locale fica em `src/proxy.ts`. Não recrie `middleware.ts`.
- O site público é uma página contínua: hero, serviços, método, sobre e contato. A navegação usa `#services`, `#approach`, `#about` e `#contact`. As rotas antigas redirecionam para essas âncoras.
- Use npm e mantenha o `package-lock.json`. Antes de atualizar dependências, confira engines e peer dependencies; não contorne conflitos com `--legacy-peer-deps`.
- `src/app`: rotas, layouts e metadata; `src/components`: elementos reutilizáveis e providers; `src/sections`: blocos de página.
- `src/styles`: tema, estilos globais e registry SSR; `src/hooks`: hooks reutilizáveis, atualmente reservado; `src/utils`: funções puras e configuração compartilhada.
- `src/types`: tipos e declarações; `src/assets`: recursos importáveis; `src/messages`: traduções JSON; `src/i18n`: roteamento, navegação e configuração intl.
- Use nomes de arquivos e diretórios em kebab-case, componentes em PascalCase e imports internos com `@/`. Coloque estilos de componentes ou seções próximos da implementação.

## Renderização e estilos

- Preserve Server Components em páginas e layouts. Use `'use client'` apenas nas fronteiras que precisam de contexto, hooks, Styled Components ou animações.
- Mantenha `compiler.styledComponents` e o registry SSR com `ServerStyleSheet` por renderização, `useServerInsertedHTML` e limpeza das regras já emitidas.
- Centralize tokens em `src/styles/theme.ts`; use a tipagem de `DefaultTheme` e props transitórias com prefixo `$` para estilos condicionais.
- Preserve a paleta definida, geometria angular, bordas discretas e espaçamento generoso. Linear é referência estética, sem reprodução da identidade visual.
- A identidade temporária fornecida está em `src/assets/brand/lfdevlabs-temporary.png`. Preserve o original. A marca em uso é vetorial: `logo-symbol.svg`, `logo-horizontal.svg` e `src/app/icon.svg`. Reutilize `BrandLogo`; no cabeçalho, o nome usa a tipografia do site junto ao símbolo. Substitua os enquadramentos ao trocar a marca.
- Respeite `MotionConfig reducedMotion="user"` e `prefers-reduced-motion`. Conteúdo essencial deve permanecer visível sem JavaScript.

## Idiomas e acessibilidade

- Inglês é o padrão em `/`; português brasileiro usa `/pt-BR`. Preserve `localePrefix: 'as-needed'`, `localeDetection: false` e `localeCookie: false`.
- Centralize textos traduzíveis em `src/messages/en.json` e `pt-BR.json`, com as mesmas chaves. Use os helpers de `src/i18n/navigation.ts` para navegação entre rotas localizadas.
- Valide o locale antes de renderizar. Chame `setRequestLocale` antes das APIs intl nas páginas e layouts estáticos; passe locale explicitamente às traduções de metadata.
- Preserve `html lang`, canonical e alternates coerentes com o domínio oficial e cada idioma.
- Use HTML semântico, títulos hierárquicos, foco visível, navegação por teclado, textos acessíveis e ícones decorativos com `aria-hidden`.

## Validação e entrega

- Siga ESLint e Prettier. Execute `npm run lint`, `npm run typecheck`, `npm run format:check` e `npm run build` após mudanças relevantes.
- Ao alterar SSR ou i18n, verifique HTML inicial com estilos, conteúdo e idioma corretos, alternância EN/PT, redirecionamento de `/en` para `/` e ausência de erros de hidratação.
- Mantenha segredos, dependências e artefatos gerados fora do Git. O build e a execução local não exigem variáveis de ambiente. O destino previsto de hospedagem é a Vercel; não publique o site nem altere DNS sem pedido explícito.
- Documente limitações e verificações efetivamente realizadas, sem declarar sucesso antecipadamente.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
