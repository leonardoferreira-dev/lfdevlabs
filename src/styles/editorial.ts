'use client';

import styled from 'styled-components';

export const Split = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.78fr);
  gap: 2.5rem 4rem;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const HeroBlock = styled.header`
  padding-block: clamp(4.25rem, 8vw, 6.75rem) clamp(3rem, 5vw, 4rem);
`;

export const PageHero = styled.header`
  padding-block: clamp(4rem, 8vw, 6.5rem) clamp(2.25rem, 4vw, 3.25rem);
`;

export const HeroVisual = styled.div`
  justify-self: end;
  width: min(100%, 22rem);
  padding: 0.75rem;

  svg {
    display: block;
    width: 100%;
    height: auto;
    filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.2))
      drop-shadow(0 0 26px rgba(37, 99, 235, 0.28))
      drop-shadow(0 0 36px rgba(139, 92, 246, 0.14));
  }

  @media (max-width: 900px) {
    justify-self: start;
    width: min(100%, 15.5rem);
  }
`;

export const Reach = styled.p`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.35rem 0 0;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.875rem;

  svg {
    flex-shrink: 0;
  }
`;

export const Rail = styled.dl<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $columns = 4 }) => $columns}, minmax(0, 1fr));
  gap: 1.25rem 1.5rem;
  margin: 0;
  padding-block: 1.35rem 1.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  dt {
    margin: 0 0 0.4rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    letter-spacing: 0.04em;
  }

  dd {
    margin: 0;
    font-size: 0.975rem;
    line-height: 1.45;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Columns = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem 2.5rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const Column = styled.li`
  padding-top: 1.2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    margin: 0 0 0.6rem;
    font-size: 1.0625rem;
    font-weight: 540;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;

export const ServiceList = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 3.5rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const ServiceItem = styled.li`
  padding-block: 1.55rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  svg {
    display: block;
    margin-bottom: 0.95rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    stroke-width: 1.5;
  }

  h3 {
    margin: 0 0 0.45rem;
    font-size: 1.05rem;
    font-weight: 540;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;

export const Quad = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem 1.75rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 960px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const Step = styled.li`
  padding-top: 1.15rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    margin: 0 0 0.6rem;
    font-size: 1.05rem;
    font-weight: 540;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }
`;

export const Pull = styled.div`
  max-width: 46rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);

  p {
    margin: 0;
    font-size: clamp(1.7rem, 3.3vw, 2.4rem);
    font-weight: 520;
    letter-spacing: -0.042em;
    line-height: 1.18;
  }
`;

export const Entry = styled.article`
  display: grid;
  grid-template-columns: minmax(12rem, 0.7fr) minmax(0, 1.3fr);
  gap: 1.15rem 4rem;
  padding-block: 2.6rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h2 {
    margin: 0;
    font-size: clamp(1.35rem, 2vw, 1.6rem);
    font-weight: 540;
    letter-spacing: -0.032em;
    line-height: 1.2;
  }

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const EntryBody = styled.div`
  display: grid;
  gap: 1.35rem;

  h3 {
    margin: 0 0 0.35rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.02rem;
    line-height: 1.7;
  }
`;

export const Prose = styled.div`
  display: grid;
  gap: 1.15rem;
  max-width: 42rem;

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.0625rem;
    line-height: 1.75;
  }
`;

export const Two = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem 4rem;

  h2 {
    margin: 0 0 0.25rem;
    font-size: 1.2rem;
    font-weight: 540;
    letter-spacing: -0.03em;
  }

  ul {
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }

  li {
    padding-block: 0.85rem;
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.6;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
