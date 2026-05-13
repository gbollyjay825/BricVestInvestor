import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  HelpCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Card } from '@/components/Card';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

const STATS = [
  ['₦500M+', 'Facilitated'],
  ['12+', 'Lenders'],
  ['72hr', 'Decision'],
];

const BENEFITS = [
  { I: Zap, c: '#F59E0B', bg: '#FEF3C7', t: 'Instant pre-qualification', s: 'Soft check, no credit impact' },
  { I: ShieldCheck, c: palette.p600, bg: palette.p50, t: 'Portfolio-backed approval', s: 'Your BricVest holdings count as collateral signal' },
  { I: BarChart3, c: colors.success, bg: colors.successBg, t: 'Competitive rates', s: 'Starting from 16.5% p.a.' },
  { I: Calendar, c: '#3B82F6', bg: '#DBEAFE', t: 'Flexible tenure', s: 'From 12 months up to 20 years' },
];

export function MortgageIntroScreen() {
  const nav = useNavigation<any>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 110 }}>
        <PageHeader
          title=""
          onBack={false}
          right={<HelpCircle size={18} color={colors.ink} strokeWidth={1.7} />}
        />
        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient
            colors={['#0D0D1A', '#1F1545', palette.p700]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.6, y: 1 }}
            style={{
              padding: 22,
              borderRadius: 24,
              overflow: 'hidden',
              minHeight: 220,
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: -50,
                right: -50,
                width: 200,
                height: 200,
                borderRadius: 999,
                backgroundColor: 'rgba(168,85,247,0.25)',
              }}
            />
            <Pill tone="neutral" size="xs">
              ● New product
            </Pill>
            <Display size={32} weight="600" color="#fff" style={{ marginTop: 14 }}>
              Own your dream{'\n'}
              <Text style={{ fontFamily: 'Georgia', fontStyle: 'italic', fontWeight: '400' }}>home</Text>
              {' with a mortgage.'}
            </Display>
            <Text style={{ marginTop: 10, fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 19 }}>
              We connect you to 12+ Nigerian lenders. Your BricVest portfolio strengthens your application.
            </Text>
          </LinearGradient>

          <View style={{ marginTop: 14, flexDirection: 'row', gap: 8 }}>
            {STATS.map((s, i) => (
              <Card key={i} style={{ flex: 1, alignItems: 'center', paddingVertical: 14, paddingHorizontal: 8 }}>
                <Text style={{ fontSize: 20, fontWeight: '700', color: palette.p700 }}>{s[0]}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{s[1]}</Text>
              </Card>
            ))}
          </View>

          <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Why through BricVest</Eyebrow>
          <View style={{ gap: 10 }}>
            {BENEFITS.map((b, i) => (
              <View
                key={i}
                style={{
                  padding: 14,
                  borderRadius: 16,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: colors.hairline,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    backgroundColor: b.bg,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <b.I size={18} color={b.c} strokeWidth={1.7} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', fontSize: 14 }}>{b.t}</Text>
                  <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 2 }}>{b.s}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn
          iconRight={<ArrowRight size={18} color="#fff" />}
          onPress={() => nav.navigate('MortgagePrequal')}
        >
          Get pre-qualified
        </Btn>
      </View>
    </SafeAreaView>
  );
}
