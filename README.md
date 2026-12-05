# LF DevLabs

Institutional website for LF DevLabs, a Brazilian software engineering practice for clients in Brazil and abroad. The official domain is [https://lfdevlabs.com](https://lfdevlabs.com). The slogan is “Engineering the future.”

The public site is one continuous page: Home, Services, Approach, About, and Contact. English is the default language at `/`. Brazilian Portuguese is available at `/pt-BR`. Navigation uses the anchors `#services`, `#approach`, `#about`, and `#contact`. The former paths redirect to those anchors.

Official contact channels live in `src/utils/site.ts`:

- Email: `contato@leonardoferreiradev.com.br`
- WhatsApp: `https://wa.me/5533999200200`
- Upwork: the founder’s professional profile

The Upwork address is the founder’s profile, used as a channel for international clients. It is a personal profile. Conversation, contracts, and payment that start on Upwork stay on the platform. The site does not publish an hourly rate.

Oferta Play, SPB, and Agroger appear as professional experience the founder took part in. Optional project fields stay empty until authorized descriptions, technologies, responsibilities, and images are provided. The data shape is in `src/data/experience.ts`.

The repository does not invent a team, clients, testimonials, or results. Production hosting is not connected yet. The app is a standard Next.js project, builds without environment variables, and is ready for a later deployment on Vercel.

## Stack

Node.js 22 is the version in `.nvmrc`. The minimum declared in `package.json` is 20.19.0.

- Next.js 16.5 with the App Router and React 19.3
- TypeScript 5.9
- Styled Components 6.7, with server-side rendering
- Motion 15 and Lucide React
- next-intl 4.16
- ESLint 9 and Prettier 3

Exact versions are in `package.json`. Dependency resolution is locked in `package-lock.json`. The project does not use Tailwind CSS.

## Installation

From the repository root:

```bash
nvm use
npm ci
```

`npm ci` installs the lockfile as published. Use `npm install` only when changing dependencies. If nvm is not available, use a Node.js version that satisfies `engines`.

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). `/en` redirects to `/`.

## Production build

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run start
```

`npm run start` serves the production build and requires `npm run build` first. `npm run format` writes Prettier formatting.

No environment variables are required to install, develop, or build.

## Project structure

```text
src/
├── app/          # App Router, layouts, pages, metadata, sitemap, and robots
├── components/   # Reusable UI, providers, and brand components
├── sections/     # Page sections
├── styles/       # Theme, global styles, and the styled-components SSR registry
├── hooks/        # Reserved for reusable hooks
├── utils/        # Pure helpers and site configuration
├── data/         # Structured content, including professional experience
├── types/        # Shared types and library declarations
├── assets/       # Importable visual assets
├── messages/     # Translation catalogs
└── i18n/         # Locale routing, navigation, and next-intl configuration
```

Locale routing for Next.js 16 is implemented in `src/proxy.ts`.

## Internationalization

| Language             | URL      |
| -------------------- | -------- |
| English (default)    | `/`      |
| Brazilian Portuguese | `/pt-BR` |

`localePrefix` is `as-needed`, `localeDetection` is `false`, and `localeCookie` is `false`. The active language comes from the URL. Catalogs in `src/messages/en.json` and `src/messages/pt-BR.json` keep the same keys. Canonical URLs, alternates, and the sitemap use `https://lfdevlabs.com`.

## Brand

The original PNG remains at `src/assets/brand/lfdevlabs-temporary.png`. The mark in use is vector artwork:

- `src/assets/brand/logo-symbol.svg`
- `src/assets/brand/logo-horizontal.svg`
- `src/app/icon.svg`

`BrandLogo` draws the symbol. In the header, the name and slogan use the site typeface. The slogan stays in English in both languages.

Architecture and contribution rules are in [AGENTS.md](./AGENTS.md).
