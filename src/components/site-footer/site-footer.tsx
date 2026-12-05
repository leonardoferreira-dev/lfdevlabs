'use client';

import { useLocale, useTranslations } from 'next-intl';
import styled from 'styled-components';

import { BrandLogo } from '@/components/brand-logo/brand-logo';
import { ExternalLink } from '@/components/external-link/external-link';
import { UpworkLogo } from '@/components/upwork-logo/upwork-logo';
import { Container } from '@/styles/primitives';
import { onSectionClick } from '@/utils/section-scroll';
import { mainNav, sectionHref, siteConfig } from '@/utils/site';

const Footer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const Inner = styled(Container)`
  display: grid;
  gap: 2.5rem;
  padding-block: 3rem 1.75rem;
`;

const Top = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) auto auto;
  gap: 2rem 3rem;
  align-items: start;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

const Identity = styled.div`
  display: flex;
  gap: 0.9rem;
  align-items: center;
`;

const Name = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 560;
  letter-spacing: -0.03em;
`;

const Slogan = styled.p`
  margin: 0.3rem 0 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Summary = styled.p`
  max-width: 28rem;
  margin: 1.25rem 0 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9375rem;
  line-height: 1.65;
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
`;

const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 2.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9375rem;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const ChannelLink = styled(ExternalLink)`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 2.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.9375rem;
  text-decoration: none;

  svg {
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8125rem;
`;

export function SiteFooter() {
  const t = useTranslations('Footer');
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <Footer>
      <Inner>
        <Top>
          <div>
            <Identity>
              <BrandLogo variant="symbol" height="2.4rem" />
              <div>
                <Name>{siteConfig.name}</Name>
                <Slogan>{siteConfig.slogan}</Slogan>
              </div>
            </Identity>
            <Summary>{t('summary')}</Summary>
          </div>
          <Nav aria-label={t('navigate')}>
            {mainNav.map((item) => (
              <NavLink
                key={item.id}
                href={sectionHref(locale, item.id)}
                onClick={onSectionClick}
              >
                {t(item.key)}
              </NavLink>
            ))}
          </Nav>
          <Nav aria-label={t('channels')}>
            <ChannelLink href={siteConfig.whatsapp}>{t('whatsapp')}</ChannelLink>
            <ChannelLink href={`mailto:${siteConfig.email}`} newTab={false}>
              {t('email')}
            </ChannelLink>
            <ChannelLink href={siteConfig.upwork}>
              <UpworkLogo />
              {t('upwork')}
            </ChannelLink>
          </Nav>
        </Top>
        <Bottom>
          <span>lfdevlabs.com</span>
          <span>
            © {year} {siteConfig.name}. {t('rights')}
          </span>
        </Bottom>
      </Inner>
    </Footer>
  );
}
