import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';

import { routing } from '@/i18n/routing';
import { AboutSection } from '@/sections/about/about-section';
import { ApproachSection } from '@/sections/approach/approach-section';
import { ContactSection } from '@/sections/contact/contact-section';
import { HomeSection } from '@/sections/home/home-section';
import { ServicesSection } from '@/sections/services/services-section';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <main id="main-content" tabIndex={-1}>
      <HomeSection />
      <ServicesSection />
      <ApproachSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
