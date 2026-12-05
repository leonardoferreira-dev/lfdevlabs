'use client';

import { useLocale, useTranslations } from 'next-intl';
import styled from 'styled-components';

import { BrandLogo } from '@/components/brand-logo/brand-logo';
import { LanguageSwitcher } from '@/components/language-switcher/language-switcher';
import { useActiveSection } from '@/hooks/use-active-section';
import { Container } from '@/styles/primitives';
import { onSectionClick } from '@/utils/section-scroll';
import { mainNav, sectionHref } from '@/utils/site';

const Header = styled.header`
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(12, 13, 20, 0.82);
  backdrop-filter: blur(16px);
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  gap: 1.5rem 2rem;
  min-height: 4.75rem;

  @media (max-width: ${({ theme }) => theme.layout.header}) {
    flex-wrap: wrap;
    min-height: 0;
    padding-block: 0.85rem 0.35rem;
  }
`;

const Brand = styled.a`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  min-height: 2.75rem;
  text-decoration: none;
`;

const DesktopLogo = styled(BrandLogo)`
  @media (max-width: 640px) {
    && {
      display: none;
    }
  }
`;

const MobileLogo = styled(BrandLogo)`
  && {
    display: none;
  }

  @media (max-width: 640px) {
    && {
      display: block;
    }
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.25rem 1.35rem;

  @media (max-width: ${({ theme }) => theme.layout.header}) {
    order: 3;
    flex-basis: 100%;
    gap: 0.15rem 1.1rem;
    padding-block: 0.15rem 0.55rem;
  }
`;

const NavLink = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 2.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;
  text-decoration: none;
  transition: color 160ms ease;

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &[aria-current='true'] {
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  &[aria-current='true']::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0.45rem;
    left: 0;
    height: 1px;
    background: currentColor;
  }
`;

const Tools = styled.div`
  margin-left: auto;
`;

const SkipLink = styled.a`
  position: absolute;
  z-index: 30;
  top: 0.5rem;
  left: 1rem;
  padding: 0.75rem 1rem;
  transform: translateY(-200%);
  color: #ffffff;
  background: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:focus {
    transform: translateY(0);
  }
`;

export function SiteHeader() {
  const t = useTranslations('Header');
  const locale = useLocale();
  const active = useActiveSection();

  return (
    <Header id="top">
      <SkipLink href="#main-content">{t('skipToContent')}</SkipLink>
      <Inner>
        <Brand href={sectionHref(locale)} aria-label={t('home')} onClick={onSectionClick}>
          <DesktopLogo />
          <MobileLogo variant="symbol" height="2.15rem" />
        </Brand>
        <Nav aria-label={t('primary')}>
          {mainNav.map((item) => (
            <NavLink
              key={item.id}
              href={sectionHref(locale, item.id)}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={onSectionClick}
            >
              {t(item.key)}
            </NavLink>
          ))}
        </Nav>
        <Tools>
          <LanguageSwitcher />
        </Tools>
      </Inner>
    </Header>
  );
}
