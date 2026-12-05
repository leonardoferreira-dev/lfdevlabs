'use client';

import { Globe2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import styled from 'styled-components';

import { Link, usePathname } from '@/i18n/navigation';

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  > svg {
    margin-right: 0.375rem;
  }
`;

const LocaleLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border: 1px solid transparent;
  border-radius: 3px;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;

  &[aria-current='page'] {
    color: ${({ theme }) => theme.colors.textPrimary};
    border-color: ${({ theme }) => theme.colors.border};
    background-color: ${({ theme }) => theme.colors.surface};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('LanguageSwitcher');

  return (
    <Navigation aria-label={t('label')}>
      <Globe2 size={16} aria-hidden="true" />
      <LocaleLink
        href={pathname}
        locale="en"
        hrefLang="en"
        lang="en"
        aria-label={t('english')}
        aria-current={locale === 'en' ? 'page' : undefined}
      >
        {t('englishShort')}
      </LocaleLink>
      <LocaleLink
        href={pathname}
        locale="pt-BR"
        hrefLang="pt-BR"
        lang="pt-BR"
        aria-label={t('portuguese')}
        aria-current={locale === 'pt-BR' ? 'page' : undefined}
      >
        {t('portugueseShort')}
      </LocaleLink>
    </Navigation>
  );
}
