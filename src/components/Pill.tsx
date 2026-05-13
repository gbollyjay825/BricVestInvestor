import { ReactNode } from 'react';
import { Text, View, ViewStyle, StyleSheet } from 'react-native';
import { colors, palette, Tone } from '@/theme/tokens';

type Props = {
  children: ReactNode;
  tone?: Tone;
  size?: 'xs' | 'sm';
  style?: ViewStyle;
};

export function Pill({ children, tone = 'neutral', size = 'sm', style }: Props) {
  const t = TONES[tone];
  const pad = size === 'xs' ? { paddingVertical: 2, paddingHorizontal: 8 } : { paddingVertical: 4, paddingHorizontal: 10 };
  const fs = size === 'xs' ? 10 : 11;
  return (
    <View style={[styles.pill, { backgroundColor: t.bg }, pad, style]}>
      <Text style={{ color: t.fg, fontSize: fs, fontWeight: '600', letterSpacing: 0.2, textTransform: 'uppercase' }}>
        {children}
      </Text>
    </View>
  );
}

const TONES: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: '#F3F3F2', fg: colors.ink70 },
  success: { bg: colors.successBg, fg: colors.success },
  warn: { bg: colors.warnBg, fg: colors.warn },
  error: { bg: colors.errorBg, fg: colors.error },
  brand: { bg: palette.p100, fg: palette.p700 },
  brandSolid: { bg: palette.p500, fg: '#fff' },
  inkSolid: { bg: colors.ink, fg: '#fff' },
  info: { bg: colors.infoBg, fg: colors.info },
};

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
