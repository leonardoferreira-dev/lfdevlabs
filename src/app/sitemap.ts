import type { MetadataRoute } from 'next';

import { siteConfig } from '@/utils/site';

const paths = ['', '/services', '/approach', '/about', '/contact'] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const en = `${siteConfig.url}${path || '/'}`;
    const pt = `${siteConfig.url}/pt-BR${path}`;

    return [
      {
        url: en,
        alternates: { languages: { en, 'pt-BR': pt, 'x-default': en } },
      },
      {
        url: pt,
        alternates: { languages: { en, 'pt-BR': pt, 'x-default': en } },
      },
    ];
  });
}
