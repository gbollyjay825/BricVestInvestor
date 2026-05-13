import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Wallet, Building2, CreditCard, Zap } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Pill } from '@/components/Pill';
import { ModalHeader } from './ModalHeader';
import { colors, palette } from '@/theme/tokens';

type Method = {
  id: string;
  icon: any;
  label: string;
  sub: string;
  recommended?: boolean;
};

const METHODS: Method[] = [
  { id: 'wallet_ngn', icon: Wallet, label: 'NGN Wallet', sub: 'Available: ₦41.2M', recommended: true },
  { id: 'wallet_usd', icon: Wallet, label: 'USD Wallet', sub: 'Available: $18,400 · FX applies' },
  { id: 'paystack', icon: Building2, label: 'Bank transfer', sub: 'Via Paystack · instant' },
  { id: 'card_ng', icon: CreditCard, label: 'Card · NGN', sub: 'Paystack or Flutterwave' },
  { id: 'stripe', icon: CreditCard, label: 'Card · USD/GBP', sub: 'Via Stripe' },
  { id: 'applepay', icon: Zap, label: 'Apple Pay', sub: 'Stripe · Face ID' },
];

export function PaymentMethodScreen() {
  const nav = useNavigation<any>();
  const [sel, setSel] = useState('wallet_ngn');
  return (
    <Screen edges={['top']}>
      <ModalHeader title="Payment method" step={4} total={5} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 }}>
        <Display size={26} weight="600">
          How will you{'\n'}pay?
        </Display>
        <Text style={{ marginTop: 8, fontSize: 13, color: colors.ink50 }}>
          Charging <Text style={{ fontWeight: '700' }}>₦26,622,000</Text> for 18 sqm
        </Text>

        <View style={{ marginTop: 20, gap: 8 }}>
          {METHODS.map((m) => {
            const a = m.id === sel;
            const Icon = m.icon;
            return (
              <Pressable
                key={m.id}
                onPress={() => setSel(m.id)}
                style={{
                  padding: 14,
                  borderRadius: 16,
                  backgroundColor: '#fff',
                  borderWidth: 1.5,
                  borderColor: a ? palette.p500 : colors.hairline,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: a ? palette.p500 : '#F3F3F2',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} color={a ? '#fff' : colors.ink70} strokeWidth={1.7} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={{ fontWeight: '600', fontSize: 14 }}>{m.label}</Text>
                    {m.recommended ? <Pill tone="success" size="xs">Recommended</Pill> : null}
                  </View>
                  <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 2 }}>{m.sub}</Text>
                </View>
                <View
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 999,
                    borderWidth: 1.5,
                    borderColor: a ? palette.p500 : colors.ink15,
                    backgroundColor: a ? palette.p500 : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {a ? <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: '#fff' }} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View
          style={{
            marginTop: 20,
            padding: 12,
            borderRadius: 12,
            backgroundColor: '#F3F3F2',
          }}
        >
          <Text style={{ fontSize: 11, color: colors.ink50, lineHeight: 17 }}>
            🔒 256-bit encrypted. BricVest never stores your card details — handled by PCI-DSS partners.
          </Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('PaymentProcess')}>Pay ₦26,622,000</Btn>
      </View>
    </Screen>
  );
}
