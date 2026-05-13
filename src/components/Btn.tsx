import { ReactNode } from 'react';
import { Pressable, Text, View, ViewStyle, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, palette, shadow } from '@/theme/tokens';

type Variant = 'primary' | 'primaryDark' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

type Props = {
  children?: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  full?: boolean;
  style?: ViewStyle;
};

const sizes: Record<Size, { h: number; fs: number; px: number; r: number }> = {
  sm: { h: 40, fs: 14, px: 14, r: 12 },
  md: { h: 52, fs: 16, px: 20, r: 16 },
  lg: { h: 56, fs: 17, px: 24, r: 18 },
};

const variants: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: palette.p500, fg: '#fff', border: 'transparent' },
  primaryDark: { bg: colors.ink, fg: '#fff', border: 'transparent' },
  secondary: { bg: '#fff', fg: colors.ink, border: colors.ink15 },
  ghost: { bg: 'transparent', fg: palette.p600, border: 'transparent' },
  danger: { bg: '#fff', fg: colors.error, border: '#FECACA' },
};

export function Btn({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  onPress,
  disabled,
  full = true,
  style,
}: Props) {
  const s = sizes[size];
  const v = variants[variant];
  const inner = (
    <View
      style={[
        styles.row,
        {
          height: s.h,
          paddingHorizontal: s.px,
          width: full ? '100%' : undefined,
        },
      ]}
    >
      {icon}
      {children ? (
        <Text style={{ color: disabled ? '#A1A1AA' : v.fg, fontSize: s.fs, fontWeight: '600', letterSpacing: -0.2 }}>
          {children}
        </Text>
      ) : null}
      {iconRight}
    </View>
  );
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [
        {
          height: s.h,
          borderRadius: s.r,
          backgroundColor: disabled ? '#E5E5E5' : variant === 'primary' ? 'transparent' : v.bg,
          borderWidth: v.border === 'transparent' ? 0 : 1,
          borderColor: v.border,
          opacity: pressed ? 0.85 : 1,
          width: full ? '100%' : 'auto',
        },
        variant === 'primary' && !disabled ? shadow.button : undefined,
        style,
      ]}
    >
      {variant === 'primary' && !disabled ? (
        <LinearGradient
          colors={[palette.p500, palette.p600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: s.r }]}
        />
      ) : null}
      {inner}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
