'use client';

import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { Container, Lede, PrimaryLink } from '@/styles/primitives';

const Block = styled.div`
  max-width: 36rem;
  padding-block: clamp(4.5rem, 10vw, 7.5rem);

  h1 {
    margin: 0;
    font-size: clamp(2.2rem, 4vw, 3.4rem);
    font-weight: 550;
    letter-spacing: -0.048em;
    line-height: 1.08;
  }
`;

const Back = styled.div`
  margin-top: 2rem;
`;

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <main id="main-content" tabIndex={-1}>
      <Container>
        <Block>
          <h1>{t('title')}</h1>
          <Lede>{t('description')}</Lede>
          <Back>
            <PrimaryLink href="/">{t('back')}</PrimaryLink>
          </Back>
        </Block>
      </Container>
    </main>
  );
}
