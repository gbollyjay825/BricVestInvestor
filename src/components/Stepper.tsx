import { View } from 'react-native';
import { palette } from '@/theme/tokens';

type Props = {
  current: number;
  total: number;
};

export function Stepper({ current, total }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 4, paddingHorizontal: 20, paddingBottom: 8 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 2,
            backgroundColor: i < current ? palette.p500 : '#E5E5E5',
          }}
        />
      ))}
    </View>
  );
}
