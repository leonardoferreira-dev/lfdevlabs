export type ExperienceProject = {
  id: string;
  name: string;
  logoSrc?: string;
  imageSrcs?: readonly string[];
  description?: string;
  segment?: string;
  technologies?: readonly string[];
  responsibilities?: readonly string[];
  href?: string;
};

// Names only. Descriptions, images, segments, technologies and responsibilities
// stay empty until authorized material is provided.
export const experienceProjects: readonly ExperienceProject[] = [
  { id: 'oferta-play', name: 'Oferta Play' },
  { id: 'spb', name: 'SPB' },
  { id: 'agroger', name: 'Agroger' },
];
