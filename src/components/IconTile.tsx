import { ReactNode } from 'react';
import { View } from 'react-native';

type Props = {
  children: ReactNode;
  size?: number;
  bg?: string;
  r?: number;
};

export function IconTile({ children, size = 42, bg = '#F3F3F2', r = 12 }: Props) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: r,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}
