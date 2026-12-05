'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';

const Canvas = styled.div`
  position: relative;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
`;

const Glow = styled.div`
  position: absolute;
  z-index: 0;
  inset: 0 0 auto;
  height: 46rem;
  pointer-events: none;
  background:
    radial-gradient(ellipse 48% 42% at 82% 0%, rgba(37, 99, 235, 0.16), transparent 64%),
    radial-gradient(ellipse 34% 32% at 8% 4%, rgba(139, 92, 246, 0.1), transparent 60%),
    radial-gradient(ellipse 24% 20% at 62% 18%, rgba(0, 165, 232, 0.06), transparent 70%);
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
`;

export function SiteCanvas({ children }: { children: ReactNode }) {
  return (
    <Canvas>
      <Glow aria-hidden="true" />
      <Content>{children}</Content>
    </Canvas>
  );
}
