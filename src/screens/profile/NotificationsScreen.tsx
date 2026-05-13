import { View, Text, Pressable } from 'react-native';
import {
  Award,
  ArrowDownRight,
  BarChart3,
  Gift,
  ShieldCheck,
  Zap,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { colors, palette } from '@/theme/tokens';

const NOTIFS = [
  {
    unread: true,
    I: ArrowDownRight,
    c: colors.success,
    bg: colors.successBg,
    t: 'Distribution received',
    s: '₦942,000 from Lekki Waterfront credited to your NGN wallet',
    time: '2h ago',
  },
  {
    unread: true,
    I: BarChart3,
    c: palette.p600,
    bg: palette.p50,
    t: 'Milestone completed',
    s: 'Ikoyi Square Tower: superstructure complete · 3 evidence photos',
    time: '6h ago',
  },
  {
    unread: true,
    I: Gift,
    c: '#F59E0B',
    bg: '#FEF3C7',
    t: 'Referral bonus pending',
    s: 'Adaeze N. completed KYC. Bonus credits when they invest.',
    time: 'Yesterday',
  },
  {
    unread: false,
    I: Zap,
    c: '#3B82F6',
    bg: '#DBEAFE',
    t: 'New property listed',
    s: 'Victoria Island Towers · Premium commercial · 18.5% projected yield',
    time: '12 Dec',
  },
  {
    unread: false,
    I: ShieldCheck,
    c: colors.ink70,
    bg: '#F3F3F2',
    t: 'New sign-in',
    s: 'MacBook Pro · Chrome · Lagos. Was this you?',
    time: '11 Dec',
  },
  {
    unread: false,
    I: Award,
    c: palette.p600,
    bg: palette.p50,
    t: 'Investment confirmed',
    s: 'BVST-IKY-72B91A · 8.2 sqm of Ikoyi Square Tower',
    time: '10 Dec',
  },
];

const CHIPS: [string, number][] = [
  ['All', 6],
  ['Returns', 1],
  ['Properties', 2],
  ['Security', 1],
];

export function NotificationsScreen() {
  return (
    <Screen>
      <PageHeader
        title="Notifications"
        right={
          <Text style={{ color: palette.p600, fontSize: 13, fontWeight: '600' }}>Mark all read</Text>
        }
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <View style={{ flexDirection: 'row', gap: 6, marginBottom: 14 }}>
          {CHIPS.map(([l, n], i) => (
            <View
              key={l}
              style={{
                paddingVertical: 7,
                paddingHorizontal: 12,
                borderRadius: 999,
                backgroundColor: i === 0 ? colors.ink : '#F3F3F2',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Text
                style={{
                  color: i === 0 ? '#fff' : colors.ink70,
                  fontSize: 12,
                  fontWeight: '600',
                }}
              >
                {l}
              </Text>
              {n > 0 ? (
                <Text style={{ opacity: 0.6, fontSize: 12, color: i === 0 ? '#fff' : colors.ink70 }}>
                  {n}
                </Text>
              ) : null}
            </View>
          ))}
        </View>
        {NOTIFS.map((n, i) => (
          <View
            key={i}
            style={{
              flexDirection: 'row',
              gap: 12,
              paddingVertical: 14,
              borderBottomWidth: i < NOTIFS.length - 1 ? 1 : 0,
              borderBottomColor: colors.hairline,
              position: 'relative',
            }}
          >
            {n.unread ? (
              <View
                style={{
                  position: 'absolute',
                  left: -6,
                  top: 24,
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  backgroundColor: palette.p500,
                }}
              />
            ) : null}
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                backgroundColor: n.bg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <n.I size={15} color={n.c} strokeWidth={1.7} />
            </View>
            <View style={{ flex: 1 }}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                }}
              >
                <Text style={{ fontWeight: n.unread ? '700' : '600', fontSize: 13 }}>{n.t}</Text>
                <Text style={{ fontSize: 10, color: colors.ink50 }}>{n.time}</Text>
              </View>
              <Text style={{ fontSize: 12, color: colors.ink70, marginTop: 3, lineHeight: 17 }}>
                {n.s}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}
