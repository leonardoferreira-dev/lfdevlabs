'use client';

import { Globe2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useLayoutEffect, type MouseEvent } from 'react';
import styled from 'styled-components';

import { usePathname, useRouter } from '@/i18n/navigation';

const SCROLL_KEY = 'lf-locale-scroll';

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  > svg {
    margin-right: 0.375rem;
  }
`;

const LocaleLink = styled.a`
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

function localePath(pathname: string, target: 'en' | 'pt-BR') {
  if (pathname === '/') return target === 'pt-BR' ? '/pt-BR' : '/';
  return `${target === 'pt-BR' ? '/pt-BR' : ''}${pathname}`;
}

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('LanguageSwitcher');

  useLayoutEffect(() => {
    const raw = sessionStorage.getItem(SCROLL_KEY);
    if (raw == null) return;
    sessionStorage.removeItem(SCROLL_KEY);

    const top = Number(raw);
    if (!Number.isFinite(top)) return;

    const restore = () => window.scrollTo({ top, left: 0, behavior: 'auto' });
    restore();
    const frame = requestAnimationFrame(restore);
    const timer = window.setTimeout(restore, 0);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [locale]);

  function changeLocale(event: MouseEvent<HTMLAnchorElement>, target: 'en' | 'pt-BR') {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    if (target === locale) return;

    sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    router.replace(pathname, { locale: target, scroll: false });
  }

  return (
    <Navigation aria-label={t('label')}>
      <Globe2 size={16} aria-hidden="true" />
      <LocaleLink
        href={localePath(pathname, 'en')}
        hrefLang="en"
        lang="en"
        aria-label={t('english')}
        aria-current={locale === 'en' ? 'page' : undefined}
        onClick={(event) => changeLocale(event, 'en')}
      >
        {t('englishShort')}
      </LocaleLink>
      <LocaleLink
        href={localePath(pathname, 'pt-BR')}
        hrefLang="pt-BR"
        lang="pt-BR"
        aria-label={t('portuguese')}
        aria-current={locale === 'pt-BR' ? 'page' : undefined}
        onClick={(event) => changeLocale(event, 'pt-BR')}
      >
        {t('portugueseShort')}
      </LocaleLink>
    </Navigation>
  );
}
