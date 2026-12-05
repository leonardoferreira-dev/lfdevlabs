'use client';

import styled from 'styled-components';

import { Link } from '@/i18n/navigation';

export const Container = styled.div`
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.maxWidth});
  margin-inline: auto;

  @media (max-width: 640px) {
    width: calc(100% - 1.5rem);
  }
`;

export const Eyebrow = styled.p`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.8125rem;
  letter-spacing: 0.04em;
  line-height: 1.5;

  &::before {
    content: '';
    flex-shrink: 0;
    width: 1.5rem;
    height: 1px;
    background: ${({ theme }) => theme.colors.primary};
  }
`;

export const Display = styled.h1`
  max-width: 16ch;
  margin: 0;
  font-size: clamp(2.85rem, 6vw, 4.85rem);
  font-weight: 550;
  letter-spacing: -0.058em;
  line-height: 1.02;

  span {
    display: block;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  @media (max-width: 480px) {
    font-size: clamp(2.55rem, 11vw, 3.25rem);
  }
`;

export const Lede = styled.p`
  max-width: 36rem;
  margin: 1.5rem 0 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.125rem;
  line-height: 1.7;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
`;

const linkBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 2.75rem;
  padding: 0.65rem 1.05rem;
  font-size: 0.9375rem;
  font-weight: 500;
  line-height: 1.2;
  text-decoration: none;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease;
`;

export const PrimaryLink = styled(Link)`
  ${linkBase}
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: #ffffff;
  background: ${({ theme }) => theme.colors.primary};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export const SecondaryLink = styled(Link)`
  ${linkBase}
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.textPrimary};
  background: transparent;

  &:hover {
    border-color: rgba(255, 255, 255, 0.32);
  }
`;

export const PrimaryAnchor = styled.a`
  ${linkBase}
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radii.sm};
  color: #ffffff;
  background: ${({ theme }) => theme.colors.primary};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryHover};
  }
`;

export const SecondaryAnchor = styled.a`
  ${linkBase}
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.textPrimary};
  background: transparent;

  &:hover {
    border-color: rgba(255, 255, 255, 0.32);
  }
`;

export const Section = styled.section`
  padding-block: clamp(3.5rem, 6vw, 5.25rem);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const SectionHeading = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  gap: 1rem 3rem;
  align-items: end;
  margin-bottom: clamp(2rem, 4vw, 3.25rem);

  h2 {
    margin: 0;
    font-size: clamp(1.85rem, 3.2vw, 2.6rem);
    font-weight: 530;
    letter-spacing: -0.045em;
    line-height: 1.12;
  }

  h2 span {
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.0625rem;
    line-height: 1.65;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const IndexLabel = styled.span`
  display: block;
  margin-bottom: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  letter-spacing: 0.06em;
`;
