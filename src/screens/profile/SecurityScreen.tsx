import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronRight, Key, ScanFace, Smartphone, Zap, ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Eyebrow } from '@/components/Eyebrow';
import { Toggle } from '@/components/Toggle';
import { colors, palette } from '@/theme/tokens';

const AUTH = [
  { I: Key, l: 'Change password', d: 'Last changed 2 months ago' },
  { I: ScanFace, l: 'Face ID', toggle: true, on: true },
  { I: Smartphone, l: 'Two-factor (SMS)', toggle: true, on: true },
  { I: Zap, l: 'Authenticator app', toggle: true, on: false },
];

const SESSIONS = [
  { d: 'iPhone 15 · Lagos', t: 'Current session', cur: true },
  { d: 'MacBook Pro · Chrome', t: '12 Dec 2025 · Lagos' },
];

export function SecurityScreen() {
  return (
    <Screen>
      <PageHeader title="Security" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <LinearGradient
          colors={[palette.p700, palette.p500]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: 16, borderRadius: 20, overflow: 'hidden' }}
        >
          <View
            style={{
              position: 'absolute',
              top: -30,
              right: -30,
              width: 100,
              height: 100,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <ShieldCheck size={28} color="#fff" strokeWidth={1.7} />
            <View>
              <Text style={{ fontWeight: '600', fontSize: 16, color: '#fff' }}>Account secured</Text>
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>
                3 of 4 security layers active
              </Text>
            </View>
          </View>
        </LinearGradient>

        <Eyebrow style={{ marginTop: 18, marginBottom: 8, paddingLeft: 4 }}>Authentication</Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            overflow: 'hidden',
          }}
        >
          {AUTH.map((it, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                borderBottomWidth: i < AUTH.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  backgroundColor: palette.p50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <it.I size={15} color={palette.p600} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600' }}>{it.l}</Text>
                {it.d ? (
                  <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 1 }}>{it.d}</Text>
                ) : null}
              </View>
              {it.toggle ? <Toggle on={it.on} /> : <ChevronRight size={14} color={colors.ink30} />}
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 18, marginBottom: 8, paddingLeft: 4 }}>Active sessions</Eyebrow>
        <Card>
          {SESSIONS.map((s, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 10,
                borderBottomWidth: i < SESSIONS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: s.cur ? colors.success : colors.ink30,
                }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '600' }}>{s.d}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 1 }}>{s.t}</Text>
              </View>
              {!s.cur ? (
                <Text style={{ fontSize: 12, color: colors.error, fontWeight: '600' }}>Revoke</Text>
              ) : null}
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
