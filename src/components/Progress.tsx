import { View } from 'react-native';
import { palette } from '@/theme/tokens';

type Props = {
  value: number;
  color?: string;
  bg?: string;
  h?: number;
};

export function Progress({ value, color = palette.p500, bg = '#F1EFEC', h = 6 }: Props) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <View style={{ width: '100%', height: h, borderRadius: 999, backgroundColor: bg, overflow: 'hidden' }}>
      <View style={{ width: `${clamped}%`, height: '100%', backgroundColor: color, borderRadius: 999 }} />
    </View>
  );
}
