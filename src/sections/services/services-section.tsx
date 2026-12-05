'use client';

import { useTranslations } from 'next-intl';

import { Entry, EntryBody, PageHero, Prose } from '@/styles/editorial';
import {
  Container,
  Display,
  Eyebrow,
  IndexLabel,
  Lede,
  Section,
} from '@/styles/primitives';

const items = ['custom', 'mobile', 'web', 'integrations', 'automation', 'ai'] as const;

export function ServicesSection() {
  const t = useTranslations('ServicesPage');

  return (
    <main id="main-content" tabIndex={-1}>
      <Container>
        <PageHero>
          <Eyebrow>{t('eyebrow')}</Eyebrow>
          <Display>
            {t('title')} <span>{t('titleAccent')}</span>
          </Display>
          <Lede>{t('description')}</Lede>
        </PageHero>
        <div>
          {items.map((key, index) => (
            <Entry key={key} aria-labelledby={`service-${key}`}>
              <div>
                <IndexLabel>{String(index + 1).padStart(2, '0')}</IndexLabel>
                <h2 id={`service-${key}`}>{t(`items.${key}.title`)}</h2>
              </div>
              <EntryBody>
                <div>
                  <h3>{t('problem')}</h3>
                  <p>{t(`items.${key}.problem`)}</p>
                </div>
                <div>
                  <h3>{t('build')}</h3>
                  <p>{t(`items.${key}.build`)}</p>
                </div>
                <div>
                  <h3>{t('result')}</h3>
                  <p>{t(`items.${key}.result`)}</p>
                </div>
              </EntryBody>
            </Entry>
          ))}
        </div>
      </Container>
      <Section>
        <Container>
          <Prose>
            <p>{t('note')}</p>
          </Prose>
        </Container>
      </Section>
    </main>
  );
}
