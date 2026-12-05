import type { ReactNode } from 'react';

type ExternalLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  newTab?: boolean;
};

export function ExternalLink({
  href,
  className,
  children,
  newTab = true,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      className={className}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      {children}
    </a>
  );
}
