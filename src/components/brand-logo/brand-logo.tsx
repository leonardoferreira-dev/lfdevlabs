'use client';

import styled from 'styled-components';

import { siteConfig } from '@/utils/site';

import { MarkShapes, markViewBox } from './mark';

const SymbolFrame = styled.span<{ $height?: string }>`
  display: block;
  line-height: 0;
  height: ${({ $height }) => $height ?? 'auto'};

  svg {
    display: block;
    width: ${({ $height }) => ($height ? 'auto' : '100%')};
    height: ${({ $height }) => ($height ? '100%' : 'auto')};
  }
`;

const Lockup = styled.span`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  height: 2.65rem;
`;

const Word = styled.span`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.28rem;
`;

const Name = styled.span`
  color: #ffffff;
  font-size: 1.28rem;
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1;
  white-space: nowrap;

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Tagline = styled.span`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.5625rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
`;

type BrandLogoProps = {
  variant?: 'lockup' | 'symbol';
  className?: string;
  height?: string;
};

export function BrandLogo({ variant = 'lockup', className, height }: BrandLogoProps) {
  if (variant === 'symbol') {
    return (
      <SymbolFrame className={className} $height={height} aria-hidden="true">
        <svg viewBox={markViewBox} aria-hidden="true">
          <MarkShapes />
        </svg>
      </SymbolFrame>
    );
  }

  return (
    <Lockup className={className} aria-hidden="true">
      <SymbolFrame $height="100%">
        <svg viewBox={markViewBox} aria-hidden="true">
          <MarkShapes />
        </svg>
      </SymbolFrame>
      <Word>
        <Name>
          LF<span>DevLabs</span>
        </Name>
        <Tagline>{siteConfig.slogan}</Tagline>
      </Word>
    </Lockup>
  );
}
