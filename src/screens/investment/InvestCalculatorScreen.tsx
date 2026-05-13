import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Minus, Plus } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { Pill } from '@/components/Pill';
import { Spark } from '@/components/Spark';
import { ModalHeader } from './ModalHeader';
import { PROPERTIES, FX_RATES } from '@/data/properties';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

export function InvestCalculatorScreen() {
  const nav = useNavigation<any>();
  const p = PROPERTIES[0];
  const [sqm, setSqm] = useState(18);
  const investment = sqm * p.pricePerSqm;
  const mgmt = investment * 0.015;
  const escrow = investment * 0.005;
  const total = investment + mgmt + escrow;
  const pct = (sqm / p.areaSqm) * 100;
  const proj5 = investment * Math.pow(1 + p.yield / 100 + 0.12, 5);

  return (
    <Screen edges={['top']}>
      <ModalHeader title="Build your stake" step={2} total={5} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 }}>
        <Display size={26} weight="600">
          Choose your share
        </Display>

        <View
          style={{
            marginTop: 24,
            padding: 20,
            borderRadius: 22,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            alignItems: 'center',
          }}
        >
          <Eyebrow>Square metres</Eyebrow>
          <View
            style={{
              marginTop: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
            }}
          >
            <Pressable
              onPress={() => setSqm(Math.max(4, sqm - 1))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                backgroundColor: '#F3F3F2',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Minus size={18} color={colors.ink} strokeWidth={1.7} />
            </Pressable>
            <View style={{ alignItems: 'center' }}>
              <Display size={56} weight="600" style={{ letterSpacing: -2 }}>
                {sqm}
              </Display>
              <Text style={{ fontSize: 12, color: colors.ink50, marginTop: -4 }}>
                sqm · {pct.toFixed(3)}% of property
              </Text>
            </View>
            <Pressable
              onPress={() => setSqm(Math.min(p.availableSqm, sqm + 1))}
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                backgroundColor: palette.p500,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Plus size={18} color="#fff" strokeWidth={1.7} />
            </Pressable>
          </View>
          <View style={{ marginTop: 16, flexDirection: 'row', gap: 6, justifyContent: 'center' }}>
            {[5, 10, 18, 30, 60].map((v) => (
              <Pressable
                key={v}
                onPress={() => setSqm(v)}
                style={{
                  paddingVertical: 6,
                  paddingHorizontal: 14,
                  borderRadius: 999,
                  backgroundColor: sqm === v ? palette.p500 : '#F3F3F2',
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: sqm === v ? '#fff' : colors.ink70 }}>
                  {v}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <LinearGradient
          colors={[palette.p800, palette.p600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ marginTop: 16, padding: 20, borderRadius: 22 }}
        >
          <Eyebrow color="rgba(255,255,255,0.6)">Investment amount</Eyebrow>
          <Display size={36} weight="600" color="#fff" style={{ marginTop: 6 }}>
            {fmt.ngn(investment)}
          </Display>
          <Text style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
            ≈ ${Math.round(investment / FX_RATES.NGN_USD).toLocaleString()} USD
          </Text>
        </LinearGradient>

        <View
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          {[
            ['Stake price', investment],
            ['Management fee · 1.5%', mgmt],
            ['Escrow fee · 0.5%', escrow],
          ].map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 8,
                borderBottomWidth: i < 2 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <Text style={{ color: colors.ink70, fontSize: 14 }}>{r[0] as string}</Text>
              <Text style={{ fontFamily: 'Courier', fontWeight: '600', fontSize: 14 }}>
                {fmt.ngn(r[1] as number)}
              </Text>
            </View>
          ))}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: 12,
              marginTop: 4,
              borderTopWidth: 1.5,
              borderTopColor: colors.ink15,
            }}
          >
            <Text style={{ fontWeight: '700', fontSize: 15 }}>Total charge</Text>
            <Text style={{ fontSize: 20, fontWeight: '700', letterSpacing: -0.4 }}>
              {fmt.ngn(total)}
            </Text>
          </View>
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <Eyebrow>Projected in 5 years</Eyebrow>
          <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
            <Display size={28} weight="600" serif italic color={colors.success}>
              {fmt.ngnShort(proj5)}
            </Display>
            <Pill tone="success">+{((proj5 / investment - 1) * 100).toFixed(0)}%</Pill>
          </View>
          <View style={{ marginTop: 10 }}>
            <Spark
              data={Array.from({ length: 21 }, (_, i) => investment * Math.pow(1.26, i / 4))}
              w={300}
              h={60}
              color={colors.success}
              fill={colors.success}
            />
          </View>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn
          onPress={() => nav.navigate('InvestReview')}
          iconRight={<ArrowRight size={18} color="#fff" />}
        >
          {`Review · ${fmt.ngnShort(total)}`}
        </Btn>
      </View>
    </Screen>
  );
}
