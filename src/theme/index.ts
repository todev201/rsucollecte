// ============================================================
// RSU Collecte – Design System
// ============================================================

export const COLORS = {
  // Brand primaires
  primary:       '#1B4FD8',   // Royal Blue profond
  primaryLight:  '#3B6DEF',
  primaryDark:   '#0F35A0',
  primaryFaded:  '#E8EEFB',

  // Accent
  accent:        '#00C48C',   // Vert réussite
  accentLight:   '#E6FAF5',

  // Sémantiques
  success:       '#16A34A',
  successLight:  '#DCFCE7',
  warning:       '#F59E0B',
  warningLight:  '#FEF3C7',
  error:         '#DC2626',
  errorLight:    '#FEE2E2',
  info:          '#0284C7',
  infoLight:     '#E0F2FE',

  // Neutres
  white:         '#FFFFFF',
  background:    '#F4F6FB',
  surface:       '#FFFFFF',
  border:        '#DDE3F0',
  borderLight:   '#EEF1F8',

  // Texte
  textPrimary:   '#0F172A',
  textSecondary: '#475569',
  textMuted:     '#94A3B8',
  textOnPrimary: '#FFFFFF',

  // Divers
  overlay:       'rgba(15,23,42,0.45)',
  cardShadow:    'rgba(27,79,216,0.12)',
};

export const FONTS = {
  Light:    'Poppins-Light',
  Regular:  'Poppins-Regular',
  Medium:   'Poppins-Medium',
  SemiBold: 'Poppins-SemiBold',
  Bold:     'Poppins-Bold',
  Black:    'Poppins-Black',
};

export const RADIUS = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  24,
  full: 999,
};

export const SPACING = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
};

export const SHADOWS = {
  sm: {
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const TYPOGRAPHY = {
  h1: { fontFamily: FONTS.Bold,    fontSize: 28, color: COLORS.textPrimary,   lineHeight: 36 },
  h2: { fontFamily: FONTS.Bold,    fontSize: 22, color: COLORS.textPrimary,   lineHeight: 30 },
  h3: { fontFamily: FONTS.SemiBold,fontSize: 18, color: COLORS.textPrimary,   lineHeight: 26 },
  h4: { fontFamily: FONTS.SemiBold,fontSize: 15, color: COLORS.textPrimary,   lineHeight: 22 },
  body: { fontFamily: FONTS.Regular, fontSize: 14, color: COLORS.textSecondary, lineHeight: 22 },
  caption: { fontFamily: FONTS.Regular, fontSize: 12, color: COLORS.textMuted, lineHeight: 18 },
  label: { fontFamily: FONTS.Medium, fontSize: 13, color: COLORS.textSecondary, lineHeight: 20 },
  button: { fontFamily: FONTS.SemiBold, fontSize: 15, color: COLORS.textOnPrimary },
};
