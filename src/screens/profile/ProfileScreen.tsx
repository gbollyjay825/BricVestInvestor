import { View, Text, Pressable, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Bell,
  Building2,
  Check,
  ChevronRight,
  FileText,
  Gift,
  HelpCircle,
  LogOut,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PageHeader } from '@/components/PageHeader';
import { Pill } from '@/components/Pill';
import { Eyebrow } from '@/components/Eyebrow';
import { colors, palette } from '@/theme/tokens';

type SectionItem = {
  I: any;
  l: string;
  d?: string;
  badge?: string;
  route?: string;
};

function ProfileSection({ title, items }: { title: string; items: SectionItem[] }) {
  const nav = useNavigation<any>();
  return (
    <View style={{ marginTop: 18 }}>
      <Eyebrow style={{ marginBottom: 8, paddingLeft: 4 }}>{title}</Eyebrow>
      <View
        style={{
          backgroundColor: '#fff',
          borderRadius: 16,
          borderWidth: 1,
          borderColor: colors.hairline,
          overflow: 'hidden',
        }}
      >
        {items.map((it, i) => (
          <Pressable
            key={i}
            onPress={() => it.route && nav.navigate(it.route)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingVertical: 13,
              paddingHorizontal: 14,
              borderBottomWidth: i < items.length - 1 ? 1 : 0,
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
            {it.badge ? <Pill tone="brand" size="xs">{it.badge}</Pill> : null}
            {it.d ? <Text style={{ fontSize: 12, color: colors.ink50 }}>{it.d}</Text> : null}
            <ChevronRight size={14} color={colors.ink30} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        <PageHeader
          title="Profile"
          onBack={false}
          right={
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Settings size={18} color={colors.ink} strokeWidth={1.7} />
            </View>
          }
        />
        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient
            colors={[palette.p700, palette.p500]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ padding: 20, borderRadius: 22, overflow: 'hidden' }}
          >
            <View
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <LinearGradient
                colors={['#FCD34D', '#F59E0B']}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2.5,
                  borderColor: 'rgba(255,255,255,0.4)',
                }}
              >
                <Text style={{ fontSize: 24, fontWeight: '700', color: '#fff' }}>C</Text>
              </LinearGradient>
              <View>
                <Text style={{ fontSize: 20, fontWeight: '700', color: '#fff' }}>Chidi Okonkwo</Text>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2 }}>
                  chidi@okonkwo.io
                </Text>
                <View
                  style={{
                    marginTop: 8,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 4,
                    paddingVertical: 4,
                    paddingHorizontal: 10,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    alignSelf: 'flex-start',
                  }}
                >
                  <Check size={11} color="#fff" strokeWidth={3} />
                  <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>Verified · Tier 3</Text>
                </View>
              </View>
            </View>
            <View
              style={{
                marginTop: 18,
                paddingTop: 14,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255,255,255,0.18)',
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.65)',
                    textTransform: 'uppercase',
                    letterSpacing: 0.4,
                  }}
                >
                  Portfolio
                </Text>
                <Text style={{ fontSize: 17, fontWeight: '700', color: '#fff', marginTop: 2 }}>
                  ₦56.58M
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.65)',
                    textTransform: 'uppercase',
                    letterSpacing: 0.4,
                  }}
                >
                  Pending
                </Text>
                <Text style={{ fontSize: 17, fontWeight: '700', color: '#fff', marginTop: 2 }}>
                  ₦1.94M
                </Text>
              </View>
            </View>
          </LinearGradient>

          <ProfileSection
            title="Account"
            items={[
              { I: User, l: 'Personal details', route: 'EditProfile' },
              { I: ShieldCheck, l: 'Security', d: 'Face ID on', route: 'Security' },
              { I: FileText, l: 'KYC documents', d: 'Approved', route: 'Documents' },
              { I: Building2, l: 'Bank accounts', route: 'BankAccounts' },
            ]}
          />
          <ProfileSection
            title="Rewards"
            items={[
              { I: Gift, l: 'Refer & earn', badge: '₦50K', route: 'Referral' },
              { I: Bell, l: 'Notifications', d: '3 unread', route: 'Notifications' },
            ]}
          />
          <ProfileSection
            title="Support"
            items={[
              { I: HelpCircle, l: 'Help & support', route: 'Help' },
              { I: Settings, l: 'Settings', route: 'Settings' },
              { I: FileText, l: 'Legal & policies' },
            ]}
          />

          <View
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 14,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: colors.hairline,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <LogOut size={16} color={colors.error} strokeWidth={1.7} />
            <Text style={{ color: colors.error, fontWeight: '600', fontSize: 14 }}>Sign out</Text>
          </View>

          <Text style={{ marginTop: 16, textAlign: 'center', fontSize: 11, color: colors.ink30 }}>
            BricVest v2.4.1 · ICP licensed
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
