// Design tokens for the Jadwal Kuliah app.
// Palette idea: "kampus malam" — deep indigo (formal / almamater) paired
// with warm amber (highlight / graduation-cord gold) on a cool paper base.
// Two type roles: Plus Jakarta Sans for display/headings, Inter for body/data.

import { Platform } from 'react-native';

export const colors = {
  // brand
  indigo: '#232C6B',
  indigoDeep: '#171B45',
  indigoSoft: '#5563C1',
  amber: '#F5A623',
  amberSoft: '#FDE7BF',

  // day accents (signature color-coding used across screens)
  daySenin: '#4C5FD5',
  daySelasa: '#12A594',
  dayRabu: '#F5A623',
  dayKamis: '#7C5CFC',
  dayJumat: '#2E9E68',
  daySabtu: '#E4572E',
  dayMinggu: '#C2185B',

  // surfaces
  paper: '#F3F5FB',
  surface: '#FFFFFF',
  surfaceAlt: '#EEF1FA',

  // text
  ink: '#1B1E2B',
  inkSoft: '#4A4F63',
  slate: '#6B7280',
  slateLight: '#9AA1B4',
  onIndigo: '#FFFFFF',
  onIndigoSoft: '#C6CBEF',

  // lines / states
  line: '#E7E9F3',
  lineSoft: '#F0F2F9',
  cardBorder: 'rgba(23, 27, 69, 0.055)',
  success: '#1E9E6B',
  white: '#FFFFFF',
};

export const dayColor = (day) => {
  const map = {
    Senin: colors.daySenin,
    Selasa: colors.daySelasa,
    Rabu: colors.dayRabu,
    Kamis: colors.dayKamis,
    Jumat: colors.dayJumat,
    Sabtu: colors.daySabtu,
    Minggu: colors.dayMinggu,
  };
  return map[day] || colors.indigo;
};

export const fonts = {
  display: 'PlusJakartaSans_700Bold',
  displayXBold: 'PlusJakartaSans_800ExtraBold',
  displayMedium: 'PlusJakartaSans_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
};

// Slightly roomier scale — more breathing room between hero, cards, and text.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32,
  xxxl: 44,
};

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  pill: 999,
};

// react-native-web only turns shadowColor/shadowOffset/shadowOpacity/shadowRadius
// into a real CSS box-shadow in some versions, and `elevation` never works on web
// at all — so cards would render "flat" there. We set an explicit boxShadow for
// web and the native shadow/elevation pair for iOS/Android, tuned strong enough
// to actually read as a floating card rather than a faint smudge.
export const shadow = {
  card: Platform.select({
    web: { boxShadow: '0 12px 28px rgba(23, 27, 69, 0.14)' },
    default: {
      shadowColor: colors.indigoDeep,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 18,
      elevation: 6,
    },
  }),
  soft: Platform.select({
    web: { boxShadow: '0 6px 16px rgba(23, 27, 69, 0.10)' },
    default: {
      shadowColor: colors.indigoDeep,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 10,
      elevation: 3,
    },
  }),
  chip: Platform.select({
    web: { boxShadow: '0 2px 6px rgba(23, 27, 69, 0.08)' },
    default: {
      shadowColor: colors.indigoDeep,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 4,
      elevation: 2,
    },
  }),
};
