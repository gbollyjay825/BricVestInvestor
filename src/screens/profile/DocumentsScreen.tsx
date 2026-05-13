import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Building2,
  FileText,
  Home,
  HelpCircle,
  ScanFace,
  ShieldCheck,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { colors, palette } from '@/theme/tokens';

const DOCS = [
  { I: Building2, t: 'BVN verification', s: '••••••71204' },
  { I: FileText, t: 'International passport', s: 'A•••2398 · Expires 2031' },
  { I: ScanFace, t: 'Selfie & liveness', s: 'Verified 14 Mar 2025' },
  { I: Home, t: 'Proof of address', s: 'EKEDC bill · 12 Apr 2025' },
];

export function DocumentsScreen() {
  return (
    <Screen>
      <PageHeader title="Documents" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <LinearGradient
          colors={['#047857', '#10B981']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: 20, borderRadius: 22, overflow: 'hidden' }}
        >
          <View
            style={{
              position: 'absolute',
              top: -20,
              right: -20,
              width: 110,
              height: 110,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ShieldCheck size={22} color="#fff" strokeWidth={1.7} />
            </View>
            <View>
              <Eyebrow color="rgba(255,255,255,0.7)">KYC Status</Eyebrow>
              <Text style={{ fontSize: 22, fontWeight: '700', marginTop: 2, color: '#fff' }}>
                Fully verified
              </Text>
            </View>
          </View>
          <View
            style={{
              marginTop: 16,
              height: 6,
              borderRadius: 3,
              backgroundColor: 'rgba(255,255,255,0.15)',
              overflow: 'hidden',
            }}
          >
            <View style={{ height: '100%', width: '100%', backgroundColor: '#fff' }} />
          </View>
          <Text style={{ marginTop: 8, fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
            4 of 4 checks complete · Tier 3 access
          </Text>
        </LinearGradient>

        <View style={{ marginTop: 18, gap: 10 }}>
          {DOCS.map((it, i) => (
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
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: colors.successBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <it.I size={16} color={colors.success} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{it.t}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{it.s}</Text>
              </View>
              <Pill tone="success" size="xs">Verified</Pill>
            </View>
          ))}
        </View>

        <View
          style={{
            marginTop: 22,
            padding: 14,
            borderRadius: 14,
            backgroundColor: '#F3F3F2',
            flexDirection: 'row',
            gap: 10,
          }}
        >
          <HelpCircle size={16} color={colors.ink50} strokeWidth={1.7} />
          <Text style={{ flex: 1, fontSize: 12, color: colors.ink70, lineHeight: 18 }}>
            Need to update a document? Contact{' '}
            <Text style={{ color: palette.p600, fontWeight: '700' }}>compliance@bricvest.com</Text>
          </Text>
        </View>
      </View>
    </Screen>
  );
}
