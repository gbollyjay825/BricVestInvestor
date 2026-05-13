import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Copy, Gift, HelpCircle, Share2 } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Card } from '@/components/Card';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { colors, palette } from '@/theme/tokens';

const REFERRALS = [
  { n: 'Adaeze N.', d: '14 Dec 2025', s: 'Invested', a: '+₦50K', tone: 'success' as const },
  { n: 'Tunde O.', d: '08 Dec 2025', s: 'Invested', a: '+₦50K', tone: 'success' as const },
  { n: 'Ifeoma A.', d: '02 Dec 2025', s: 'KYC pending', a: 'Pending', tone: 'warn' as const },
  { n: 'Femi K.', d: '28 Nov 2025', s: 'Joined', a: 'Pending', tone: 'warn' as const },
];

export function ReferralScreen() {
  return (
    <Screen>
      <PageHeader title="" right={<HelpCircle size={18} color={colors.ink} strokeWidth={1.7} />} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <LinearGradient
          colors={['#4C1D95', '#7C3AED', '#A855F7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.7, y: 1 }}
          style={{
            paddingVertical: 28,
            paddingHorizontal: 20,
            borderRadius: 24,
            overflow: 'hidden',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 64,
              height: 64,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.18)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Gift size={28} color="#fff" strokeWidth={1.7} />
          </View>
          <Text
            style={{
              marginTop: 14,
              fontSize: 12,
              letterSpacing: 1.4,
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            Earn for every friend
          </Text>
          <Display size={36} weight="500" color="#fff" serif italic style={{ marginTop: 4 }}>
            ₦50,000
          </Display>
          <Text style={{ marginTop: 6, fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
            credited when they invest
          </Text>
        </LinearGradient>

        <View
          style={{
            marginTop: 18,
            padding: 16,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 2,
            borderStyle: 'dashed',
            borderColor: palette.p300,
          }}
        >
          <Eyebrow>Your code</Eyebrow>
          <View
            style={{
              marginTop: 8,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text
              style={{
                fontFamily: 'Courier',
                fontSize: 24,
                fontWeight: '700',
                color: palette.p700,
                letterSpacing: 2,
              }}
            >
              CHIDI50
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <View
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  backgroundColor: palette.p50,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Copy size={12} color={palette.p600} strokeWidth={1.7} />
                <Text style={{ color: palette.p600, fontSize: 12, fontWeight: '600' }}>Copy</Text>
              </View>
              <View
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                  borderRadius: 10,
                  backgroundColor: palette.p500,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Share2 size={12} color="#fff" strokeWidth={1.7} />
                <Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>Share</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={{ marginTop: 16, flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 26, fontWeight: '700' }}>7</Text>
            <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>Friends referred</Text>
          </Card>
          <Card style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 26, fontWeight: '700', color: colors.success }}>₦200K</Text>
            <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>Earned to date</Text>
          </Card>
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Recent referrals</Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            overflow: 'hidden',
          }}
        >
          {REFERRALS.map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 12,
                paddingHorizontal: 14,
                borderBottomWidth: i < REFERRALS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: '#F3F3F2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontWeight: '700', fontSize: 13, color: colors.ink70 }}>{r.n[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '600' }}>{r.n}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
                  {r.s} · {r.d}
                </Text>
              </View>
              <Pill tone={r.tone} size="xs">
                {r.a}
              </Pill>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
