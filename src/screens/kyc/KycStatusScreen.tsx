import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Check } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Pill } from '@/components/Pill';
import { Eyebrow } from '@/components/Eyebrow';
import { colors, palette } from '@/theme/tokens';

const CHECKS = [
  { t: 'BVN verified', d: 'Matched with NIBSS records', ok: true },
  { t: 'Identity document', d: 'NIN · accepted', ok: true },
  { t: 'Selfie liveness', d: '99.2% match confidence', ok: true },
  { t: 'Address', d: 'Awaiting manual review', ok: false },
];

function ProgressRing({ pct = 67 }: { pct?: number }) {
  const size = 140;
  const r = 60;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={size / 2} cy={size / 2} r={r} stroke="#E5E5E5" strokeWidth={10} fill="none" />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={palette.p500}
        strokeWidth={10}
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}

export function KycStatusScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="" right={<Pill tone="warn">Under review</Pill>} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40, alignItems: 'center' }}>
        <View style={{ marginVertical: 20, position: 'relative' }}>
          <ProgressRing pct={67} />
          <View
            style={[
              StyleSheet.absoluteFillObject,
              { alignItems: 'center', justifyContent: 'center' },
            ]}
          >
            <Display size={36} weight="600" color={palette.p600}>
              67%
            </Display>
            <Eyebrow style={{ marginTop: 4 }}>Reviewing</Eyebrow>
          </View>
        </View>
        <Display size={28} weight="600">
          Almost there.
        </Display>
        <Text
          style={{
            fontSize: 15,
            color: colors.ink50,
            marginTop: 8,
            paddingHorizontal: 20,
            textAlign: 'center',
            lineHeight: 22,
          }}
        >
          Our compliance team is reviewing your documents. You'll hear back within 24 hours.
        </Text>
        <View
          style={{
            width: '100%',
            marginTop: 24,
            padding: 16,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          {CHECKS.map((s, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 10,
                borderBottomWidth: i < CHECKS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 999,
                  backgroundColor: s.ok ? colors.successBg : colors.warnBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.ok ? (
                  <Check size={14} color={colors.success} strokeWidth={3} />
                ) : (
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.warn }} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{s.t}</Text>
                <Text style={{ fontSize: 12, color: colors.ink50 }}>{s.d}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn variant="secondary" onPress={() => nav.replace('Main')}>
          Notify me when ready
        </Btn>
      </View>
    </Screen>
  );
}
