import type { MouseEvent } from 'react';

export function onSectionClick(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const href = event.currentTarget.getAttribute('href');
  if (!href?.includes('#')) return;

  const id = href.slice(href.indexOf('#') + 1);
  const target = document.getElementById(id);
  if (!target) return;

  const path = href.slice(0, href.indexOf('#')) || window.location.pathname;
  if (path !== window.location.pathname) return;

  event.preventDefault();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduce ? 'auto' : 'smooth';

  if (id === 'top') window.scrollTo({ top: 0, behavior });
  else target.scrollIntoView({ behavior, block: 'start' });

  const next =
    id === 'top'
      ? `${window.location.pathname}${window.location.search}`
      : `${window.location.pathname}${window.location.search}#${id}`;
  window.history.pushState(null, '', next);
  window.dispatchEvent(new Event('hashchange'));
}
