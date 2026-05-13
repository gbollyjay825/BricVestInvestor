import { View, Text } from 'react-native';
import {
  Award,
  Bell,
  ChevronRight,
  Coins,
  Gift,
  Globe,
  Mail,
  Moon,
  ShieldCheck,
  Zap,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Toggle } from '@/components/Toggle';
import { colors, palette } from '@/theme/tokens';

const PREFS = [
  { I: Coins, l: 'Default currency', d: 'NGN' },
  { I: Globe, l: 'Language', d: 'English' },
  { I: Moon, l: 'Appearance', d: 'System' },
];

const NOTIFS = [
  { I: Bell, l: 'Push notifications', on: true },
  { I: Award, l: 'Investments & escrow', on: true },
  { I: Gift, l: 'Returns & distributions', on: true },
  { I: Zap, l: 'New properties', on: false },
  { I: ShieldCheck, l: 'Security alerts', on: true },
  { I: Mail, l: 'Promotions & news', on: false },
];

export function SettingsScreen() {
  return (
    <Screen>
      <PageHeader title="Settings" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow style={{ marginBottom: 8, paddingLeft: 4 }}>Preferences</Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            overflow: 'hidden',
          }}
        >
          {PREFS.map((it, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 13,
                paddingHorizontal: 14,
                borderBottomWidth: i < PREFS.length - 1 ? 1 : 0,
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
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '500' }}>{it.l}</Text>
              <Text style={{ fontSize: 13, color: colors.ink50 }}>{it.d}</Text>
              <ChevronRight size={14} color={colors.ink30} />
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 18, marginBottom: 8, paddingLeft: 4 }}>Notifications</Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            overflow: 'hidden',
          }}
        >
          {NOTIFS.map((it, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 12,
                paddingHorizontal: 14,
                borderBottomWidth: i < NOTIFS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  backgroundColor: '#F3F3F2',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <it.I size={15} color={colors.ink70} strokeWidth={1.7} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: '500' }}>{it.l}</Text>
              <Toggle on={it.on} />
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 18, marginBottom: 8, paddingLeft: 4 }} color={colors.error}>
          Danger zone
        </Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            padding: 14,
          }}
        >
          <Text style={{ fontWeight: '600', fontSize: 14, color: colors.error }}>Delete account</Text>
          <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 4, lineHeight: 18 }}>
            Permanently removes your account. Active holdings must be liquidated first. Contact
            support to proceed.
          </Text>
        </View>
      </View>
    </Screen>
  );
}
