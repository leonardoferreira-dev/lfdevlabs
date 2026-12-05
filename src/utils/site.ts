export const siteConfig = {
  name: 'LF DevLabs',
  markName: 'LFDevLabs',
  slogan: 'Engineering the future.',
  url: 'https://lfdevlabs.com',
  email: 'contato@leonardoferreiradev.com.br',
  whatsapp: 'https://wa.me/5533999200200',
  upwork: 'https://www.upwork.com/freelancers/~012d3cb32da83047ff',
  country: 'Brazil',
  defaultLanguage: 'en',
  languages: ['en', 'pt-BR'],
} as const;

export const mainNav = [
  { href: '/services', key: 'services' },
  { href: '/approach', key: 'approach' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const;

export type MainNavHref = (typeof mainNav)[number]['href'];

export const contactChannels = [
  { id: 'whatsapp', href: siteConfig.whatsapp },
  { id: 'email', href: `mailto:${siteConfig.email}` },
  { id: 'upwork', href: siteConfig.upwork },
] as const;

export type ContactChannelId = (typeof contactChannels)[number]['id'];
