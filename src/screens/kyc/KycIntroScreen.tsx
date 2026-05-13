import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Building2, FileText, Camera, MapPin } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Eyebrow } from '@/components/Eyebrow';
import { colors, palette } from '@/theme/tokens';

const STEPS = [
  { n: 1, t: 'BVN Verification', s: 'Bank verification number lookup', I: Building2 },
  { n: 2, t: 'Identity Document', s: "NIN, passport, or driver's licence", I: FileText },
  { n: 3, t: 'Live Selfie', s: 'Quick face liveness check', I: Camera },
  { n: 4, t: 'Proof of Address', s: 'Optional — speeds up review', I: MapPin },
];

export function KycIntroScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="Verification" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        <View
          style={{
            padding: 18,
            borderRadius: 22,
            backgroundColor: palette.p50,
            borderWidth: 1,
            borderColor: palette.p100,
            marginBottom: 22,
          }}
        >
          <Eyebrow color={palette.p700}>Required · 5 mins</Eyebrow>
          <Display size={26} weight="600" color={palette.p800} style={{ marginTop: 8 }}>
            Let's verify{'\n'}your identity.
          </Display>
          <Text style={{ marginTop: 10, fontSize: 14, color: palette.p700, lineHeight: 21 }}>
            CBN & SEC require us to verify investors before any funds move. Your data stays encrypted.
          </Text>
        </View>
        <Eyebrow style={{ marginBottom: 12 }}>What you'll do</Eyebrow>
        <View style={{ gap: 8 }}>
          {STEPS.map((s) => (
            <View
              key={s.n}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                padding: 14,
                paddingHorizontal: 16,
                backgroundColor: '#fff',
                borderRadius: 18,
                borderWidth: 1,
                borderColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: palette.p100,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <s.I size={20} color={palette.p700} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 15 }}>{s.t}</Text>
                <Text style={{ fontSize: 12, color: colors.ink50 }}>{s.s}</Text>
              </View>
              <Eyebrow>{`0${s.n}`}</Eyebrow>
            </View>
          ))}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('KycBvn')}>Start verification</Btn>
      </View>
    </Screen>
  );
}
