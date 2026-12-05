'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';

import { ExternalLink } from '@/components/external-link/external-link';
import { UpworkLogo } from '@/components/upwork-logo/upwork-logo';
import { siteConfig } from '@/utils/site';

const Anchor = styled(ExternalLink)`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 2.75rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  font-size: 0.9375rem;
  text-decoration: none;

  svg {
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
  }

  &:hover {
    color: #ffffff;
  }
`;

export function UpworkLink({ children }: { children: ReactNode }) {
  return (
    <Anchor href={siteConfig.upwork}>
      <UpworkLogo />
      {children}
    </Anchor>
  );
}
