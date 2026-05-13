import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { ImgBox } from '@/components/ImgBox';
import { ModalHeader } from './ModalHeader';
import { PROPERTIES } from '@/data/properties';
import { colors, palette } from '@/theme/tokens';

export function InvestSelectScreen() {
  const nav = useNavigation<any>();
  const p = PROPERTIES[0];
  const [unit, setUnit] = useState<'sqm' | 'pct'>('sqm');
  return (
    <Screen edges={['top']}>
      <ModalHeader title="Invest" step={1} total={5} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
        <Display size={26} weight="600">
          How would you{'\n'}like to own?
        </Display>

        <View
          style={{
            marginTop: 20,
            padding: 14,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
          }}
        >
          <ImgBox src={p.img} h={64} w={64} r={10} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '600', fontSize: 14 }}>{p.title}</Text>
            <Text style={{ fontSize: 12, color: colors.ink50 }}>
              {p.location.split(',')[0]} · {p.yield}% yield
            </Text>
          </View>
        </View>

        <Eyebrow style={{ marginTop: 24, marginBottom: 10 }}>Ownership unit</Eyebrow>
        <View
          style={{
            flexDirection: 'row',
            gap: 6,
            padding: 4,
            backgroundColor: '#F3F3F2',
            borderRadius: 14,
          }}
        >
          {[
            { id: 'sqm', l: 'By square metre', s: '₦1.45M / sqm' },
            { id: 'pct', l: 'By percentage', s: 'Of total property' },
          ].map((o) => {
            const a = unit === o.id;
            return (
              <Pressable
                key={o.id}
                onPress={() => setUnit(o.id as any)}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                  borderRadius: 11,
                  alignItems: 'center',
                  backgroundColor: a ? '#fff' : 'transparent',
                }}
              >
                <Text style={{ fontWeight: '600', fontSize: 13 }}>{o.l}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{o.s}</Text>
              </Pressable>
            );
          })}
        </View>

        <View
          style={{
            marginTop: 24,
            padding: 16,
            borderRadius: 18,
            backgroundColor: palette.p50,
            borderWidth: 1,
            borderColor: palette.p100,
          }}
        >
          <Eyebrow color={palette.p700}>Minimum investment</Eyebrow>
          <Text
            style={{
              fontSize: 22,
              fontWeight: '700',
              color: palette.p800,
              marginTop: 6,
              letterSpacing: -0.5,
            }}
          >
            ₦5,000,000
          </Text>
          <Text style={{ fontSize: 12, color: palette.p700, marginTop: 4 }}>
            ≈ 3.45 sqm at current price
          </Text>
        </View>

        <View
          style={{
            marginTop: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 14,
          }}
        >
          <View>
            <Eyebrow>Available</Eyebrow>
            <Text style={{ fontSize: 17, fontWeight: '700', marginTop: 2 }}>
              {p.availableSqm.toLocaleString()} sqm
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Eyebrow>Total area</Eyebrow>
            <Text style={{ fontSize: 17, fontWeight: '700', marginTop: 2 }}>
              {p.areaSqm.toLocaleString()} sqm
            </Text>
          </View>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn
          iconRight={<ArrowRight size={18} color="#fff" />}
          onPress={() => nav.navigate('InvestCalculator')}
        >
          Build your stake
        </Btn>
      </View>
    </Screen>
  );
}
