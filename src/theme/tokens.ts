export const palette = {
  p50: '#F5F3FF',
  p100: '#EDE9FE',
  p200: '#DDD6FE',
  p300: '#C4B5FD',
  p400: '#A855F7',
  p500: '#7C3AED',
  p600: '#6D28D9',
  p700: '#5B21B6',
  p800: '#4C1D95',
  accent: '#A855F7',
};

export const colors = {
  bg: '#FAFAFA',
  surface: '#FFFFFF',
  ink: '#0B0B12',
  ink70: '#3F3F46',
  ink50: '#6B7280',
  ink30: '#9CA3AF',
  ink15: '#D4D4D8',
  hairline: '#EDECEA',
  success: '#0F8B5C',
  successBg: '#E6F6EE',
  error: '#DC2626',
  errorBg: '#FEE2E2',
  warn: '#B45309',
  warnBg: '#FEF3C7',
  info: '#3B82F6',
  infoBg: '#DBEAFE',
};

export const fonts = {
  display: 'PlusJakartaSans',
  body: 'Inter',
  mono: 'JetBrainsMono',
  serif: 'InstrumentSerif',
} as const;

export const radius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 16,
  xl: 20,
  xxl: 24,
  pill: 999,
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 0,
    elevation: 0,
  },
  button: {
    shadowColor: palette.p500,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  toggle: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
};

export type Tone =
  | 'neutral'
  | 'success'
  | 'warn'
  | 'error'
  | 'brand'
  | 'brandSolid'
  | 'inkSolid'
  | 'info';
