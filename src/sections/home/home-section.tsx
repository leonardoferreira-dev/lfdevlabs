'use client';

import { Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';

import { BrandLogo } from '@/components/brand-logo/brand-logo';
import {
  Column,
  Columns,
  HeroBlock,
  HeroVisual,
  Pull,
  Rail,
  Reach,
  Split,
} from '@/styles/editorial';
import {
  Actions,
  Container,
  Display,
  Eyebrow,
  Lede,
  PrimaryAnchor,
  SecondaryAnchor,
  Section,
  SectionHeading,
} from '@/styles/primitives';
import { onSectionClick } from '@/utils/section-scroll';
import { sectionHref } from '@/utils/site';

const specs = ['practice', 'origin', 'market', 'focus'] as const;
const outcomes = ['clarity', 'fit', 'continuity'] as const;

export function HomeSection() {
  const t = useTranslations('Home');
  const locale = useLocale();

  return (
    <>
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
                <PrimaryAnchor
                  href={sectionHref(locale, 'services')}
                  onClick={onSectionClick}
                >
                  {t('primaryCta')}
                </PrimaryAnchor>
                <SecondaryAnchor
                  href={sectionHref(locale, 'approach')}
                  onClick={onSectionClick}
                >
                  {t('secondaryCta')}
                </SecondaryAnchor>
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
            <PrimaryAnchor
              href={sectionHref(locale, 'approach')}
              onClick={onSectionClick}
            >
              {t('closeCta')}
            </PrimaryAnchor>
          </Actions>
        </Container>
      </Section>
    </>
  );
}
