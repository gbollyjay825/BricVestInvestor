import { View, Text, Pressable } from 'react-native';
import { Building2, CreditCard, Zap } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

const METHODS = [
  { I: Building2, t: 'Bank transfer', s: 'Instant via Paystack', def: true },
  { I: CreditCard, t: 'Debit card', s: 'Verve, Mastercard, Visa' },
  { I: Zap, t: 'USSD', s: '*737# transfer' },
];

export function TopUpScreen() {
  return (
    <Screen>
      <PageHeader title="Top up" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        <Eyebrow>Amount</Eyebrow>
        <View
          style={{
            marginTop: 12,
            padding: 22,
            borderRadius: 22,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 13, color: colors.ink50 }}>NGN</Text>
          <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'baseline' }}>
            <Text style={{ fontSize: 22, fontWeight: '600', color: colors.ink50 }}>₦</Text>
            <Text style={{ fontSize: 52, fontWeight: '600', letterSpacing: -2 }}>5,000,000</Text>
          </View>
          <Text style={{ marginTop: 8, fontSize: 12, color: colors.ink50 }}>≈ $3,352.10 USD</Text>
        </View>
        <View style={{ marginTop: 10, flexDirection: 'row', gap: 6 }}>
          {['₦1M', '₦5M', '₦10M', 'Max'].map((v) => (
            <Pressable
              key={v}
              style={{
                flex: 1,
                paddingVertical: 11,
                borderRadius: 12,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '600' }}>{v}</Text>
            </Pressable>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 8 }}>Pay with</Eyebrow>
        <View style={{ gap: 8 }}>
          {METHODS.map((p, i) => (
            <View
              key={i}
              style={{
                padding: 14,
                borderRadius: 14,
                backgroundColor: '#fff',
                borderWidth: 1.5,
                borderColor: p.def ? palette.p500 : colors.hairline,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  backgroundColor: p.def ? palette.p500 : '#F3F3F2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <p.I size={16} color={p.def ? '#fff' : colors.ink70} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{p.t}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{p.s}</Text>
              </View>
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  borderWidth: 1.5,
                  borderColor: p.def ? palette.p500 : colors.ink15,
                  backgroundColor: p.def ? palette.p500 : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {p.def ? <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#fff' }} /> : null}
              </View>
            </View>
          ))}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn>Top up ₦5,000,000</Btn>
      </View>
    </Screen>
  );
}
