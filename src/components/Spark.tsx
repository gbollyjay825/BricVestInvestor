import Svg, { Polyline, Path } from 'react-native-svg';
import { palette } from '@/theme/tokens';

type Props = {
  data: number[];
  w?: number;
  h?: number;
  color?: string;
  fill?: string;
};

export function Spark({ data, w = 120, h = 36, color = palette.p500, fill }: Props) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h * 0.9 - 2}`)
    .join(' ');
  const fillPath = `M0,${h} L${pts} L${w},${h} Z`;
  return (
    <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {fill ? <Path d={fillPath} fill={fill} opacity={0.18} /> : null}
      <Polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
