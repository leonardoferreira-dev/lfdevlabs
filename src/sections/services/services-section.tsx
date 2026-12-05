'use client';

import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { Entry, EntryBody, Prose } from '@/styles/editorial';
import { Container, IndexLabel, Section, SectionHeading } from '@/styles/primitives';

const Note = styled(Prose)`
  margin-top: 2.25rem;
`;

const items = ['custom', 'mobile', 'web', 'integrations', 'automation', 'ai'] as const;

export function ServicesSection() {
  const t = useTranslations('ServicesPage');

  return (
    <Section id="services" aria-labelledby="services-title">
      <Container>
        <SectionHeading>
          <h2 id="services-title">
            {t('title')} <span>{t('titleAccent')}</span>
          </h2>
          <p>{t('description')}</p>
        </SectionHeading>
        <div>
          {items.map((key, index) => (
            <Entry key={key} aria-labelledby={`service-${key}`}>
              <div>
                <IndexLabel>{String(index + 1).padStart(2, '0')}</IndexLabel>
                <h3 id={`service-${key}`}>{t(`items.${key}.title`)}</h3>
              </div>
              <EntryBody>
                <div>
                  <h4>{t('problem')}</h4>
                  <p>{t(`items.${key}.problem`)}</p>
                </div>
                <div>
                  <h4>{t('build')}</h4>
                  <p>{t(`items.${key}.build`)}</p>
                </div>
                <div>
                  <h4>{t('result')}</h4>
                  <p>{t(`items.${key}.result`)}</p>
                </div>
              </EntryBody>
            </Entry>
          ))}
        </div>
        <Note>
          <p>{t('note')}</p>
        </Note>
      </Container>
    </Section>
  );
}
