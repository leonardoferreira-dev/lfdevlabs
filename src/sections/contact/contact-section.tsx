'use client';

import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { ExternalLink } from '@/components/external-link/external-link';
import { UpworkLink } from '@/components/upwork-link/upwork-link';
import { PageHero } from '@/styles/editorial';
import { Container, Display, Eyebrow, IndexLabel, Lede } from '@/styles/primitives';
import { siteConfig } from '@/utils/site';

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(11rem, 0.7fr) minmax(0, 1.3fr);
  gap: 1rem 3rem;
  padding-block: 2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h2 {
    margin: 0;
    font-size: 1.35rem;
    font-weight: 540;
    letter-spacing: -0.03em;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const Detail = styled.div`
  display: grid;
  align-content: start;
  gap: 0.85rem;
`;

const Mail = styled(ExternalLink)`
  color: ${({ theme }) => theme.colors.textPrimary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.875rem;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Note = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9375rem;
  line-height: 1.65;
`;

export function ContactSection() {
  const t = useTranslations('ContactPage');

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
        <List>
          <Item>
            <div>
              <IndexLabel>01</IndexLabel>
              <h2>{t('whatsappTitle')}</h2>
            </div>
            <Detail>
              <p>{t('whatsappText')}</p>
              <Mail href={siteConfig.whatsapp}>{t('whatsappTitle')}</Mail>
            </Detail>
          </Item>
          <Item>
            <div>
              <IndexLabel>02</IndexLabel>
              <h2>{t('emailTitle')}</h2>
            </div>
            <Detail>
              <p>{t('emailText')}</p>
              <Mail href={`mailto:${siteConfig.email}`} newTab={false}>
                {siteConfig.email}
              </Mail>
            </Detail>
          </Item>
          <Item>
            <div>
              <IndexLabel>03</IndexLabel>
              <h2>{t('upworkTitle')}</h2>
            </div>
            <Detail>
              <p>{t('upworkText')}</p>
              <UpworkLink>{t('upworkCta')}</UpworkLink>
              <Note>{t('upworkRules')}</Note>
            </Detail>
          </Item>
        </List>
      </Container>
    </main>
  );
}
