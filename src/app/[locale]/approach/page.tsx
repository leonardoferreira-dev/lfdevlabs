import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { routing } from '@/i18n/routing';
import { ApproachSection } from '@/sections/approach/approach-section';
import { createPageMetadata } from '@/utils/metadata';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale, namespace: 'ApproachPage' });
  return createPageMetadata({
    locale,
    path: '/approach',
    title: t('metaTitle'),
    description: t('metaDescription'),
  });
}

export default async function ApproachPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  return <ApproachSection />;
}
