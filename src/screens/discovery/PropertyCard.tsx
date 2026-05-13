import { View, Text, Pressable } from 'react-native';
import { Bookmark } from 'lucide-react-native';
import { Eyebrow } from '@/components/Eyebrow';
import { ImgBox } from '@/components/ImgBox';
import { Pill } from '@/components/Pill';
import { Progress } from '@/components/Progress';
import { colors } from '@/theme/tokens';
import { fmt } from '@/data/format';
import { Property } from '@/data/properties';

type Variant = 'normal' | 'featured';

type Props = {
  p: Property;
  variant?: Variant;
  onPress?: () => void;
};

export function PropertyCard({ p, variant = 'normal', onPress }: Props) {
  const fundedPct = (p.raisedNgn / p.targetNgn) * 100;
  if (variant === 'featured') {
    return (
      <Pressable
        onPress={onPress}
        style={{
          width: 280,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: colors.hairline,
        }}
      >
        <ImgBox src={p.img} h={170} r={0}>
          <View style={{ position: 'absolute', top: 12, left: 12 }}>
            <Pill tone="brandSolid" size="xs">{p.tag}</Pill>
          </View>
          <View
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              width: 36,
              height: 36,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.95)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bookmark size={16} color={colors.ink} strokeWidth={1.7} />
          </View>
        </ImgBox>
        <View style={{ padding: 14 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 }}>
            <Eyebrow>{p.type}</Eyebrow>
            <Text style={{ color: colors.ink30, fontSize: 10 }}>·</Text>
            <Eyebrow>{p.location.split(',')[0]}</Eyebrow>
          </View>
          <Text
            style={{ fontWeight: '600', fontSize: 16, letterSpacing: -0.3, lineHeight: 19 }}
            numberOfLines={2}
          >
            {p.title}
          </Text>
          <View style={{ marginTop: 12, flexDirection: 'row', gap: 14 }}>
            <View>
              <Eyebrow style={{ fontSize: 9 }}>Yield</Eyebrow>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.success }}>{p.yield}%</Text>
            </View>
            <View style={{ width: 1, backgroundColor: colors.hairline }} />
            <View style={{ flex: 1 }}>
              <Eyebrow style={{ fontSize: 9 }}>From</Eyebrow>
              <Text>
                <Text style={{ fontSize: 18, fontWeight: '700' }}>{fmt.ngnShort(p.pricePerSqm)}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50 }}>/sqm</Text>
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 12 }}>
            <Progress value={fundedPct} h={4} />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 6,
              }}
            >
              <Text style={{ fontSize: 11, color: colors.ink50 }}>{Math.round(fundedPct)}% funded</Text>
              <Text style={{ fontSize: 11, color: colors.ink50 }}>{p.investors} investors</Text>
            </View>
          </View>
        </View>
      </Pressable>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        gap: 12,
        padding: 12,
        borderRadius: 18,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: colors.hairline,
      }}
    >
      <ImgBox src={p.img} h={92} w={92} r={12} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Eyebrow>{p.type}</Eyebrow>
          <Text style={{ color: colors.ink30 }}>·</Text>
          <Eyebrow>{p.location.split(',')[0]}</Eyebrow>
        </View>
        <Text
          style={{ fontWeight: '600', fontSize: 15, marginTop: 3, letterSpacing: -0.2 }}
          numberOfLines={1}
        >
          {p.title}
        </Text>
        <View style={{ marginTop: 6, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 3 }}>
            <Text style={{ fontSize: 15, fontWeight: '700', color: colors.success }}>{p.yield}%</Text>
            <Text style={{ fontSize: 10, color: colors.ink50 }}>yield</Text>
          </View>
          <Text style={{ fontSize: 10, color: colors.ink30 }}>·</Text>
          <Text style={{ fontSize: 11, color: colors.ink50 }}>{Math.round(fundedPct)}% funded</Text>
        </View>
        <View style={{ marginTop: 6 }}>
          <Progress value={fundedPct} h={3} />
        </View>
      </View>
    </Pressable>
  );
}
