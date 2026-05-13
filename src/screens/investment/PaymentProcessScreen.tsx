import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Svg, { Circle } from 'react-native-svg';
import { Check, CreditCard } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { colors, palette } from '@/theme/tokens';

const STEPS = [
  { l: 'Card authorised', ok: true },
  { l: 'Routing to escrow', ok: true },
  { l: 'Confirming with developer', loading: true },
  { l: 'Issuing ownership certificate', pending: true },
];

function Ring({ pct = 70 }: { pct?: number }) {
  const size = 110;
  const r = 48;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={size / 2} cy={size / 2} r={r} stroke={palette.p100} strokeWidth={8} fill="none" />
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={palette.p500}
        strokeWidth={8}
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}

export function PaymentProcessScreen() {
  const nav = useNavigation<any>();
  useEffect(() => {
    const t = setTimeout(() => nav.replace('EscrowStatus'), 2400);
    return () => clearTimeout(t);
  }, [nav]);
  return (
    <Screen edges={['top']}>
      <View style={{ alignItems: 'center', paddingTop: 16 }}>
        <View style={{ width: 38, height: 4, borderRadius: 2, backgroundColor: colors.ink15 }} />
      </View>
      <View style={{ paddingHorizontal: 24, paddingTop: 40, alignItems: 'center' }}>
        <View style={{ position: 'relative' }}>
          <Ring pct={70} />
          <View
            style={[
              StyleSheet.absoluteFillObject,
              { alignItems: 'center', justifyContent: 'center' },
            ]}
          >
            <CreditCard size={36} color={palette.p600} strokeWidth={1.7} />
          </View>
        </View>
        <Display size={28} weight="600" style={{ marginTop: 28 }}>
          Processing payment
        </Display>
        <Text
          style={{
            marginTop: 8,
            fontSize: 14,
            color: colors.ink50,
            maxWidth: 260,
            textAlign: 'center',
            lineHeight: 21,
          }}
        >
          Authorising with your bank. This usually takes a few seconds.
        </Text>

        <View style={{ marginTop: 28, gap: 10, width: '100%' }}>
          {STEPS.map((s, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 12,
                paddingHorizontal: 14,
                backgroundColor: '#fff',
                borderRadius: 14,
                borderWidth: 1,
                borderColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: s.ok ? colors.successBg : s.loading ? palette.p100 : '#F3F3F2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.ok ? (
                  <Check size={14} color={colors.success} strokeWidth={3} />
                ) : (
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: s.loading ? palette.p600 : colors.ink30,
                    }}
                  />
                )}
              </View>
              <Text
                style={{
                  flex: 1,
                  fontSize: 13,
                  color: s.pending ? colors.ink50 : colors.ink,
                  fontWeight: s.loading ? '600' : '500',
                }}
              >
                {s.l}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
