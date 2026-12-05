export const theme = {
  colors: {
    background: '#0C0D14',
    backgroundRaised: '#101119',
    surface: '#151620',
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    cyan: '#00A5E8',
    accent: '#8B5CF6',
    textPrimary: '#F5F5F7',
    textSecondary: '#A1A1AA',
    border: 'rgba(255, 255, 255, 0.1)',
    borderStrong: 'rgba(255, 255, 255, 0.18)',
  },
  fonts: {
    sans: 'var(--font-sans), "Geist", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: 'var(--font-mono), "Geist Mono", "SFMono-Regular", ui-monospace, monospace',
  },
  layout: {
    maxWidth: '1200px',
    header: '860px',
  },
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '4rem',
    section: '7rem',
  },
  radii: {
    sm: '2px',
    md: '4px',
  },
  breakpoints: {
    mobile: '640px',
    tablet: '960px',
  },
} as const;

export type AppTheme = typeof theme;
