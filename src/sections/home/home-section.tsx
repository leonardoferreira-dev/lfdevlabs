'use client';

import {
  AppWindow,
  Blocks,
  Code2,
  Cpu,
  Globe2,
  Smartphone,
  Workflow,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';

import { BrandLogo } from '@/components/brand-logo/brand-logo';
import {
  Columns,
  Column,
  HeroBlock,
  HeroVisual,
  Quad,
  Rail,
  Reach,
  ServiceItem,
  ServiceList,
  Split,
  Step,
  Pull,
} from '@/styles/editorial';
import {
  Actions,
  Container,
  Display,
  Eyebrow,
  IndexLabel,
  Lede,
  PrimaryLink,
  SecondaryLink,
  Section,
  SectionHeading,
} from '@/styles/primitives';

const services = [
  { key: 'custom', icon: Code2 },
  { key: 'mobile', icon: Smartphone },
  { key: 'web', icon: AppWindow },
  { key: 'integrations', icon: Blocks },
  { key: 'automation', icon: Workflow },
  { key: 'ai', icon: Cpu },
] as const;

const specs = ['practice', 'origin', 'market', 'focus'] as const;
const outcomes = ['clarity', 'fit', 'continuity'] as const;
const steps = ['understand', 'shape', 'build', 'remain'] as const;

export function HomeSection() {
  const t = useTranslations('Home');

  return (
    <main id="main-content" tabIndex={-1}>
      <Container>
        <HeroBlock>
          <Split>
            <motion.div
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <Eyebrow>{t('eyebrow')}</Eyebrow>
              <Display>
                {t('title')} <span>{t('titleAccent')}</span>
              </Display>
              <Lede>{t('description')}</Lede>
              <Actions>
                <PrimaryLink href="/services">{t('primaryCta')}</PrimaryLink>
                <SecondaryLink href="/approach">{t('secondaryCta')}</SecondaryLink>
              </Actions>
              <Reach>
                <Globe2 size={15} aria-hidden="true" />
                {t('reach')}
              </Reach>
            </motion.div>
            <HeroVisual aria-hidden="true">
              <BrandLogo variant="symbol" />
            </HeroVisual>
          </Split>
        </HeroBlock>
        <Rail>
          {specs.map((key) => (
            <div key={key}>
              <dt>{t(`spec.${key}.label`)}</dt>
              <dd>{t(`spec.${key}.value`)}</dd>
            </div>
          ))}
        </Rail>
      </Container>
      <Section aria-labelledby="outcomes-title">
        <Container>
          <SectionHeading>
            <h2 id="outcomes-title">{t('outcomesTitle')}</h2>
            <p>{t('outcomesDescription')}</p>
          </SectionHeading>
          <Columns>
            {outcomes.map((key) => (
              <Column key={key}>
                <h3>{t(`outcomes.${key}.title`)}</h3>
                <p>{t(`outcomes.${key}.description`)}</p>
              </Column>
            ))}
          </Columns>
        </Container>
      </Section>
      <Section id="services" aria-labelledby="services-title">
        <Container>
          <SectionHeading>
            <h2 id="services-title">{t('servicesTitle')}</h2>
            <p>{t('servicesDescription')}</p>
          </SectionHeading>
          <ServiceList>
            {services.map(({ key, icon: Icon }) => (
              <ServiceItem key={key}>
                <Icon size={22} aria-hidden="true" />
                <h3>{t(`services.${key}.title`)}</h3>
                <p>{t(`services.${key}.description`)}</p>
              </ServiceItem>
            ))}
          </ServiceList>
          <Actions>
            <SecondaryLink href="/services">{t('primaryCta')}</SecondaryLink>
          </Actions>
        </Container>
      </Section>
      <Section aria-labelledby="method-title">
        <Container>
          <SectionHeading>
            <h2 id="method-title">{t('methodTitle')}</h2>
            <p>{t('methodDescription')}</p>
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
          <Actions>
            <SecondaryLink href="/approach">{t('methodCta')}</SecondaryLink>
          </Actions>
        </Container>
      </Section>
      <Section aria-labelledby="close-title">
        <Container>
          <Pull>
            <p>{t('statement')}</p>
          </Pull>
          <SectionHeading>
            <h2 id="close-title">{t('closeTitle')}</h2>
            <p>{t('closeText')}</p>
          </SectionHeading>
          <Actions>
            <PrimaryLink href="/approach">{t('closeCta')}</PrimaryLink>
          </Actions>
        </Container>
      </Section>
    </main>
  );
}
