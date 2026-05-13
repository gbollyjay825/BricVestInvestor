import { ReactNode } from 'react';
import { Text, TextStyle } from 'react-native';
import { colors } from '@/theme/tokens';

type Props = {
  children: ReactNode;
  color?: string;
  style?: TextStyle;
};

export function Eyebrow({ children, color, style }: Props) {
  return (
    <Text
      style={[
        {
          fontFamily: 'Courier',
          fontSize: 10,
          letterSpacing: 1.5,
          color: color ?? colors.ink50,
          fontWeight: '500',
          textTransform: 'uppercase',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
