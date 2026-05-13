import { Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { palette } from '@/theme/tokens';

type Props = {
  size?: number;
  color?: string;
};

export function Logo({ size = 28, color = palette.p500 }: Props) {
  const s = size * 0.85;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Svg width={s} height={s} viewBox="0 0 24 24">
        <Rect x={2} y={9} width={20} height={13} rx={2} fill={color} opacity={0.2} />
        <Path d="M12 2L2 9h20L12 2z" fill={color} />
        <Rect x={6} y={13} width={4} height={6} fill={color} opacity={0.9} />
        <Rect x={14} y={13} width={4} height={6} fill={color} opacity={0.9} />
      </Svg>
      <Text style={{ fontWeight: '800', fontSize: size, letterSpacing: -1, color }}>BricVest</Text>
    </View>
  );
}
