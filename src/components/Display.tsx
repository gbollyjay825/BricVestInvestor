import { ReactNode } from 'react';
import { Text, TextStyle } from 'react-native';
import { colors } from '@/theme/tokens';

type Props = {
  children: ReactNode;
  size?: number;
  weight?: TextStyle['fontWeight'];
  serif?: boolean;
  color?: string;
  italic?: boolean;
  style?: TextStyle | TextStyle[];
};

export function Display({
  children,
  size = 44,
  weight = '600',
  serif = false,
  italic = false,
  color,
  style,
}: Props) {
  return (
    <Text
      style={[
        {
          fontFamily: serif ? 'Georgia' : 'System',
          fontSize: size,
          fontWeight: weight,
          lineHeight: size * 1.05,
          letterSpacing: serif ? -0.5 : -1.2,
          color: color ?? colors.ink,
          fontStyle: italic ? 'italic' : 'normal',
        },
        style as TextStyle,
      ]}
    >
      {children}
    </Text>
  );
}
