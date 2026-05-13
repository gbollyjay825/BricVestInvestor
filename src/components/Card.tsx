import { ReactNode } from 'react';
import { View, ViewStyle } from 'react-native';
import { colors } from '@/theme/tokens';

type Props = {
  children: ReactNode;
  style?: ViewStyle | ViewStyle[];
  pad?: number;
  r?: number;
};

export function Card({ children, style, pad = 16, r = 20 }: Props) {
  return (
    <View
      style={[
        {
          backgroundColor: '#fff',
          borderRadius: r,
          padding: pad,
          borderWidth: 1,
          borderColor: colors.hairline,
        },
        style as ViewStyle,
      ]}
    >
      {children}
    </View>
  );
}
