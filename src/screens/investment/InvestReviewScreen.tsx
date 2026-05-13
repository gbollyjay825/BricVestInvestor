import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Check, ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { ImgBox } from '@/components/ImgBox';
import { ModalHeader } from './ModalHeader';
import { PROPERTIES } from '@/data/properties';
import { colors, palette } from '@/theme/tokens';

export function InvestReviewScreen() {
  const nav = useNavigation<any>();
  const p = PROPERTIES[0];
  const [ck, setCk] = useState(true);
  return (
    <Screen edges={['top']}>
      <ModalHeader title="Review" step={3} total={5} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 140 }}>
        <Display size={26} weight="600">
          Confirm your{'\n'}investment
        </Display>

        <View
          style={{
            marginTop: 22,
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
            <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 2 }}>
              {p.location.split(',')[0]} · {p.developer.name}
            </Text>
          </View>
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 18,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <Eyebrow style={{ marginBottom: 10 }}>Your stake</Eyebrow>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <Display size={36} weight="600">
              18 sqm
            </Display>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 11, color: colors.ink50 }}>= ownership</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: palette.p600 }}>0.429%</Text>
            </View>
          </View>
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 18,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          {[
            ['Stake price', '₦26,100,000'],
            ['Management fee', '₦391,500'],
            ['Escrow fee', '₦130,500'],
          ].map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 6,
              }}
            >
              <Text style={{ color: colors.ink70, fontSize: 14 }}>{r[0]}</Text>
              <Text style={{ fontFamily: 'Courier', fontWeight: '600', fontSize: 14 }}>{r[1]}</Text>
            </View>
          ))}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: 12,
              marginTop: 6,
              borderTopWidth: 1.5,
              borderTopColor: colors.ink15,
            }}
          >
            <Text style={{ fontWeight: '700', fontSize: 15 }}>Total charge</Text>
            <Text style={{ fontSize: 22, fontWeight: '700', letterSpacing: -0.4 }}>₦26,622,000</Text>
          </View>
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            backgroundColor: palette.p50,
            borderWidth: 1,
            borderColor: palette.p100,
            flexDirection: 'row',
            gap: 10,
          }}
        >
          <ShieldCheck size={20} color={palette.p700} strokeWidth={1.7} />
          <Text style={{ flex: 1, fontSize: 12, color: palette.p800, lineHeight: 18 }}>
            Funds enter <Text style={{ fontWeight: '700' }}>CBN-licensed escrow</Text> and are released to the developer only after title and milestone verification.
          </Text>
        </View>

        <Pressable
          onPress={() => setCk(!ck)}
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            flexDirection: 'row',
            gap: 10,
          }}
        >
          <View
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              backgroundColor: ck ? palette.p500 : '#fff',
              borderWidth: 1.5,
              borderColor: ck ? palette.p500 : colors.ink15,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {ck ? <Check size={14} color="#fff" strokeWidth={3} /> : null}
          </View>
          <Text style={{ flex: 1, fontSize: 12, color: colors.ink70, lineHeight: 18 }}>
            I've read the <Text style={{ color: palette.p600, fontWeight: '600' }}>Investment Terms</Text> and understand that returns are not guaranteed and capital is at risk.
          </Text>
        </Pressable>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn disabled={!ck} onPress={() => nav.navigate('PaymentMethod')}>
          Continue to payment
        </Btn>
      </View>
    </Screen>
  );
}
