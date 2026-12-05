'use client';

import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { Prose, Quad, Step, Two } from '@/styles/editorial';
import { Container, IndexLabel, Section, SectionHeading } from '@/styles/primitives';

const Sequence = styled.div`
  margin-bottom: 1.75rem;

  h3 {
    margin: 0 0 0.45rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.04em;
  }

  p {
    margin: 0;
    max-width: 38rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.65;
  }
`;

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
    <section id="approach" aria-labelledby="approach-title">
      <Section>
        <Container>
          <SectionHeading>
            <h2 id="approach-title">
              {t('title')} <span>{t('titleAccent')}</span>
            </h2>
            <p>{t('description')}</p>
          </SectionHeading>
          <Sequence>
            <h3 id="sequence-title">{t('stepsTitle')}</h3>
            <p>{t('stepsDescription')}</p>
          </Sequence>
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
    </section>
  );
}
