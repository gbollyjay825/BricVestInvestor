import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Copy, ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Pill } from '@/components/Pill';
import { Card } from '@/components/Card';
import { Eyebrow } from '@/components/Eyebrow';
import { colors, palette } from '@/theme/tokens';

export function EscrowStatusScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen edges={['top']}>
      <PageHeader title="" onBack={false} right={<Pill tone="brand">● In escrow</Pill>} />
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 100, alignItems: 'center' }}>
        <View style={{ marginVertical: 32, width: 200, height: 200, position: 'relative' }}>
          {[1, 0.78, 0.56].map((s, i) => (
            <View
              key={i}
              style={{
                position: 'absolute',
                top: 100 - (200 * s) / 2,
                left: 100 - (200 * s) / 2,
                width: 200 * s,
                height: 200 * s,
                borderRadius: 999,
                backgroundColor: palette.p500,
                opacity: 0.08 - i * 0.02,
              }}
            />
          ))}
          <LinearGradient
            colors={[palette.p600, palette.p800]}
            style={{
              position: 'absolute',
              top: 60,
              left: 60,
              width: 80,
              height: 80,
              borderRadius: 24,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ShieldCheck size={36} color="#fff" strokeWidth={1.7} />
          </LinearGradient>
        </View>
        <Display size={28} weight="600">
          Funds in escrow
        </Display>
        <Text
          style={{
            marginTop: 10,
            fontSize: 14,
            color: colors.ink50,
            paddingHorizontal: 24,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          ₦26,622,000 is protected by Paystack escrow. Release scheduled in{' '}
          <Text style={{ fontWeight: '700' }}>2 business days</Text> on title confirmation.
        </Text>

        <Card style={{ marginTop: 28, width: '100%' }}>
          <Eyebrow>Reference</Eyebrow>
          <View
            style={{
              marginTop: 6,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ fontFamily: 'Courier', fontSize: 14, fontWeight: '600' }}>
              BVST-LKW-39A82F
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Copy size={14} color={palette.p600} strokeWidth={1.7} />
              <Text style={{ color: palette.p600, fontSize: 12, fontWeight: '600' }}>Copy</Text>
            </View>
          </View>
        </Card>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.replace('InvestSuccess')}>Continue</Btn>
      </View>
    </Screen>
  );
}
