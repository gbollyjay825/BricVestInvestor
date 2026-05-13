import { Text, View, ImageSourcePropType, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { palette } from '@/theme/tokens';

type Props = {
  name?: string;
  size?: number;
  src?: ImageSourcePropType;
  border?: string;
};

export function Avatar({ name = 'Chidi Okonkwo', size = 40, src, border }: Props) {
  const initials = name
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  if (src) {
    return (
      <Image
        source={src}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: border ? 2 : 0,
          borderColor: border,
        }}
      />
    );
  }
  return (
    <LinearGradient
      colors={[palette.p500, palette.accent]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: border ? 2 : 0,
        borderColor: border,
      }}
    >
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.4 }}>{initials}</Text>
    </LinearGradient>
  );
}
