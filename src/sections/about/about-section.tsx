'use client';

import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { UpworkLink } from '@/components/upwork-link/upwork-link';
import { ExperienceSection } from '@/sections/experience/experience-section';
import { Column, Columns, PageHero, Prose, Rail } from '@/styles/editorial';
import {
  Container,
  Display,
  Eyebrow,
  Lede,
  Section,
  SectionHeading,
} from '@/styles/primitives';

const PrincipleGrid = styled(Columns)`
  grid-template-columns: 1fr 1fr;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const facts = ['name', 'mark', 'domain', 'origin', 'market', 'languages'] as const;
const principles = ['problem', 'ownership', 'security', 'horizon'] as const;

function paragraphs(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

export function AboutSection() {
  const t = useTranslations('AboutPage');
  const story = paragraphs(t.raw('story'));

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
        <Rail $columns={3}>
          {facts.map((key) => (
            <div key={key}>
              <dt>{t(`facts.${key}.label`)}</dt>
              <dd>{t(`facts.${key}.value`)}</dd>
            </div>
          ))}
        </Rail>
      </Container>
      <Section aria-labelledby="story-title">
        <Container>
          <SectionHeading>
            <h2 id="story-title">{t('storyTitle')}</h2>
          </SectionHeading>
          <Prose>
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{t('contact')}</p>
            <p>{t('founder')}</p>
            <UpworkLink>{t('upworkCta')}</UpworkLink>
          </Prose>
        </Container>
      </Section>
      <ExperienceSection />
      <Section aria-labelledby="principles-title">
        <Container>
          <SectionHeading>
            <h2 id="principles-title">{t('principlesTitle')}</h2>
            <p>{t('principlesDescription')}</p>
          </SectionHeading>
          <PrincipleGrid>
            {principles.map((key) => (
              <Column key={key}>
                <h3>{t(`principles.${key}.title`)}</h3>
                <p>{t(`principles.${key}.description`)}</p>
              </Column>
            ))}
          </PrincipleGrid>
        </Container>
      </Section>
    </main>
  );
}
