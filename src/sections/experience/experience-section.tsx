'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import styled from 'styled-components';

import { ExternalLink } from '@/components/external-link/external-link';
import { UpworkLink } from '@/components/upwork-link/upwork-link';
import { experienceProjects, type ExperienceProject } from '@/data/experience';
import { Container, IndexLabel, Section, SectionHeading } from '@/styles/primitives';

const List = styled.ol`
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Item = styled.li`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.35rem 1.25rem;
  padding-block: 1.75rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    margin: 0;
    font-size: 1.25rem;
    font-weight: 540;
    letter-spacing: -0.03em;
  }
`;

const Body = styled.div`
  display: grid;
  gap: 1rem;

  p {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.7;
  }

  h4 {
    margin: 0 0 0.4rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li + li {
    margin-top: 0.35rem;
  }
`;

const Logo = styled(Image)`
  width: auto;
  max-width: 9rem;
  height: 2.25rem;
  object-fit: contain;
  object-position: left center;
`;

const Gallery = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  gap: 0.75rem;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
`;

const ProjectLink = styled(ExternalLink)`
  color: ${({ theme }) => theme.colors.textPrimary};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Follow = styled.div`
  display: grid;
  gap: 0.35rem;
  margin-top: 1.75rem;

  p {
    margin: 0;
    max-width: 38rem;
    color: ${({ theme }) => theme.colors.textSecondary};
    line-height: 1.65;
  }
`;

function Project({ project, index }: { project: ExperienceProject; index: number }) {
  const t = useTranslations('Experience');
  const technologies = project.technologies ?? [];
  const responsibilities = project.responsibilities ?? [];
  const images = project.imageSrcs ?? [];

  return (
    <Item>
      <IndexLabel>{String(index + 1).padStart(2, '0')}</IndexLabel>
      <Body>
        {project.logoSrc ? (
          <Logo src={project.logoSrc} alt="" width={144} height={36} />
        ) : null}
        <h3>{project.name}</h3>
        {project.segment ? (
          <p>
            {t('segment')}: {project.segment}
          </p>
        ) : null}
        {project.description ? <p>{project.description}</p> : null}
        {technologies.length > 0 ? (
          <div>
            <h4>{t('technologies')}</h4>
            <ul>
              {technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {responsibilities.length > 0 ? (
          <div>
            <h4>{t('responsibilities')}</h4>
            <ul>
              {responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {images.length > 0 ? (
          <Gallery>
            {images.map((src) => (
              <li key={src}>
                <Image src={src} alt={project.name} width={1200} height={750} />
              </li>
            ))}
          </Gallery>
        ) : null}
        {project.href ? (
          <ProjectLink href={project.href}>{t('visit')}</ProjectLink>
        ) : null}
      </Body>
    </Item>
  );
}

export function ExperienceSection() {
  const t = useTranslations('Experience');

  return (
    <Section aria-labelledby="experience-title">
      <Container>
        <SectionHeading>
          <div>
            <h2 id="experience-title">{t('title')}</h2>
          </div>
          <p>{t('description')}</p>
        </SectionHeading>
        <List>
          {experienceProjects.map((project, index) => (
            <Project key={project.id} project={project} index={index} />
          ))}
        </List>
        <Follow>
          <UpworkLink>{t('upworkCta')}</UpworkLink>
          <p>{t('upworkRules')}</p>
        </Follow>
      </Container>
    </Section>
  );
}
