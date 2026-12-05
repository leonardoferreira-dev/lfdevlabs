'use client';

import { useTranslations } from 'next-intl';

import { PageHero, Prose, Quad, Step, Two } from '@/styles/editorial';
import {
  Container,
  Display,
  Eyebrow,
  IndexLabel,
  Lede,
  Section,
  SectionHeading,
} from '@/styles/primitives';

const steps = ['understand', 'shape', 'build', 'remain'] as const;

function lines(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

export function ApproachSection() {
  const t = useTranslations('ApproachPage');
  const ours = lines(t.raw('ours'));
  const yours = lines(t.raw('yours'));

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
      </Container>
      <Section aria-labelledby="sequence-title">
        <Container>
          <SectionHeading>
            <h2 id="sequence-title">{t('stepsTitle')}</h2>
            <p>{t('stepsDescription')}</p>
          </SectionHeading>
          <Quad>
            {steps.map((key, index) => (
              <Step key={key}>
                <IndexLabel>{String(index + 1).padStart(2, '0')}</IndexLabel>
                <h3>{t(`steps.${key}.title`)}</h3>
                <p>{t(`steps.${key}.description`)}</p>
              </Step>
            ))}
          </Quad>
        </Container>
      </Section>
      <Section>
        <Container>
          <Two>
            <div>
              <h2>{t('oursTitle')}</h2>
              <ul>
                {ours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>{t('yoursTitle')}</h2>
              <ul>
                {yours.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </Two>
        </Container>
      </Section>
      <Section aria-labelledby="fit-title">
        <Container>
          <SectionHeading>
            <h2 id="fit-title">{t('fitTitle')}</h2>
          </SectionHeading>
          <Prose>
            <p>{t('fitText')}</p>
          </Prose>
        </Container>
      </Section>
    </main>
  );
}
