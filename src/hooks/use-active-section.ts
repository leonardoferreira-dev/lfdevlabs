'use client';

import { useEffect, useState } from 'react';

import { mainNav } from '@/utils/site';

const sectionIds = mainNav.map((item) => item.id);

function headerOffset() {
  const header = document.querySelector('header');
  return header?.getBoundingClientRect().height ?? 0;
}

function currentSection() {
  const line = headerOffset() + 1;
  let current = '';

  for (const id of sectionIds) {
    const section = document.getElementById(id);
    if (!section) continue;
    if (section.getBoundingClientRect().top <= line) current = id;
  }

  return current;
}

export function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);

    if (elements.length === 0) return;

    const publishOffset = () => {
      document.documentElement.style.setProperty(
        '--header-offset',
        `${headerOffset()}px`,
      );
    };

    let frame = 0;
    const publish = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        publishOffset();
        setActive(currentSection());
      });
    };

    const observer = new IntersectionObserver(publish, {
      rootMargin: '-20% 0px -55% 0px',
      threshold: [0, 0.25, 0.5, 1],
    });

    elements.forEach((element) => observer.observe(element));
    publish();
    window.addEventListener('scroll', publish, { passive: true });
    window.addEventListener('resize', publish);

    const header = document.querySelector('header');
    const resizeObserver = header ? new ResizeObserver(publish) : undefined;
    resizeObserver?.observe(header as Element);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', publish);
      window.removeEventListener('resize', publish);
    };
  }, []);

  return active;
}
