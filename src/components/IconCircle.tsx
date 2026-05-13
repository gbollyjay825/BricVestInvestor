import { ReactNode } from 'react';
import { View } from 'react-native';

type Props = {
  children: ReactNode;
  size?: number;
  bg?: string;
  r?: number;
};

export function IconCircle({ children, size = 38, bg = '#F3F3F2', r }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: r ?? size / 2,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}
