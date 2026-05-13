import { ReactNode } from 'react';
import { Image, View, ViewStyle, Text, StyleSheet } from 'react-native';
import { colors } from '@/theme/tokens';

type Props = {
  src?: string;
  h?: number;
  r?: number;
  w?: number | string;
  label?: string;
  children?: ReactNode;
  style?: ViewStyle;
};

export function ImgBox({ src, h = 180, r = 16, w = '100%', label, children, style }: Props) {
  return (
    <View
      style={[
        {
          width: w as any,
          height: h,
          borderRadius: r,
          overflow: 'hidden',
          backgroundColor: '#E5E7EB',
          position: 'relative',
        },
        style,
      ]}
    >
      {src ? (
        <Image source={{ uri: src }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFillObject,
            { backgroundColor: '#EFEDE8', alignItems: 'center', justifyContent: 'center' },
          ]}
        >
          {label ? (
            <Text style={{ fontFamily: 'Courier', fontSize: 11, color: colors.ink50, letterSpacing: 1 }}>
              {label}
            </Text>
          ) : null}
        </View>
      )}
      {children}
    </View>
  );
}
