import type { Metadata } from 'next';

import { routing } from '@/i18n/routing';
import { siteConfig } from '@/utils/site';

type PageMetaInput = {
  locale: string;
  path: '' | '/services' | '/approach' | '/about' | '/contact';
  title: string;
  description: string;
};

export function createPageMetadata({
  locale,
  path,
  title,
  description,
}: PageMetaInput): Metadata {
  const en = path === '' ? '/' : path;
  const pt = path === '' ? '/pt-BR' : `/pt-BR${path}`;
  const canonical = locale === routing.defaultLocale ? en : pt;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { en, 'pt-BR': pt, 'x-default': en },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      locale: locale === 'pt-BR' ? 'pt_BR' : 'en_US',
      alternateLocale: locale === 'pt-BR' ? 'en_US' : 'pt_BR',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  alternateName: siteConfig.markName,
  url: siteConfig.url,
  slogan: siteConfig.slogan,
  email: siteConfig.email,
  description:
    'Software engineering company from Brazil. Custom software, web and mobile applications, and integrations for companies in Brazil and abroad.',
  knowsLanguage: [...siteConfig.languages],
} as const;
