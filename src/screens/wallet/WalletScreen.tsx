import { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRightLeft,
  Building2,
  Bell,
  Award,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Display } from '@/components/Display';
import { colors, palette } from '@/theme/tokens';

type Currency = 'NGN' | 'USD' | 'GBP';

const BALANCES: Record<
  Currency,
  { available: number; locked: number; grad: [string, string]; sym: string }
> = {
  NGN: { available: 41250000, locked: 5200000, grad: ['#5B21B6', '#A855F7'], sym: '₦' },
  USD: { available: 18420, locked: 0, grad: ['#10B981', '#34D399'], sym: '$' },
  GBP: { available: 9180, locked: 0, grad: ['#3B82F6', '#60A5FA'], sym: '£' },
};

const RECENT = [
  { I: ArrowDownRight, c: colors.success, bg: colors.successBg, t: 'Rental distribution', s: 'Lekki Waterfront · H2 2025', a: '+₦942,000', date: 'Today' },
  { I: Award, c: palette.p600, bg: palette.p50, t: 'Investment', s: 'Ikoyi Square Tower · 8.2 sqm', a: '−₦8,200,000', date: 'Yesterday' },
  { I: ArrowRightLeft, c: '#3B82F6', bg: '#DBEAFE', t: 'FX conversion', s: 'USD → NGN at ₦1,492.50', a: '+₦7,462,500', date: '12 Dec' },
  { I: ArrowDownRight, c: colors.success, bg: colors.successBg, t: 'Top up', s: 'GTBank ••4218', a: '+₦15,000,000', date: '10 Dec' },
];

const ACTIONS = [
  { I: ArrowDownRight, l: 'Top up', route: 'TopUp' },
  { I: ArrowUpRight, l: 'Withdraw', route: 'TopUp' },
  { I: ArrowRightLeft, l: 'Convert', route: 'FxConversion' },
  { I: Building2, l: 'Accounts', route: 'BankAccounts' },
];

export function WalletScreen() {
  const nav = useNavigation<any>();
  const [cur, setCur] = useState<Currency>('NGN');
  const b = BALANCES[cur];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        <PageHeader
          title="Wallet"
          onBack={false}
          right={
            <Pressable
              onPress={() => nav.navigate('Notifications')}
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
              <Bell size={18} color={colors.ink} strokeWidth={1.7} />
            </Pressable>
          }
        />
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              gap: 6,
              padding: 4,
              backgroundColor: '#F3F3F2',
              borderRadius: 12,
              marginBottom: 14,
            }}
          >
            {(['NGN', 'USD', 'GBP'] as Currency[]).map((c) => {
              const a = c === cur;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCur(c)}
                  style={{
                    flex: 1,
                    paddingVertical: 9,
                    borderRadius: 9,
                    alignItems: 'center',
                    backgroundColor: a ? '#fff' : 'transparent',
                  }}
                >
                  <Text style={{ fontWeight: '600', fontSize: 13, color: a ? colors.ink : colors.ink50 }}>
                    {c}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <LinearGradient
            colors={b.grad}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.6, y: 1 }}
            style={{ padding: 22, paddingHorizontal: 20, borderRadius: 24, overflow: 'hidden' }}
          >
            <View
              style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 160,
                height: 160,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.1)',
              }}
            />
            <Text
              style={{
                position: 'absolute',
                bottom: 16,
                right: 20,
                opacity: 0.4,
                fontSize: 60,
                fontWeight: '700',
                color: '#fff',
              }}
            >
              {b.sym}
            </Text>
            <Eyebrow color="rgba(255,255,255,0.65)">Available balance</Eyebrow>
            <Display size={40} weight="600" color="#fff" style={{ marginTop: 6 }}>
              {b.sym}
              {cur === 'NGN'
                ? (b.available / 1_000_000).toFixed(2) + 'M'
                : b.available.toLocaleString()}
            </Display>
            <View
              style={{
                marginTop: 16,
                flexDirection: 'row',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.6)',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  In escrow
                </Text>
                <Text
                  style={{
                    fontFamily: 'Courier',
                    fontSize: 13,
                    fontWeight: '600',
                    marginTop: 2,
                    color: '#fff',
                  }}
                >
                  {b.sym}
                  {cur === 'NGN' ? '5.20M' : b.locked.toLocaleString()}
                </Text>
              </View>
              <View style={{ height: 24, width: 1, backgroundColor: 'rgba(255,255,255,0.25)' }} />
              <View>
                <Text
                  style={{
                    fontSize: 10,
                    color: 'rgba(255,255,255,0.6)',
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                  }}
                >
                  Total
                </Text>
                <Text
                  style={{
                    fontFamily: 'Courier',
                    fontSize: 13,
                    fontWeight: '600',
                    marginTop: 2,
                    color: '#fff',
                  }}
                >
                  {b.sym}
                  {cur === 'NGN' ? '46.45M' : (b.available + b.locked).toLocaleString()}
                </Text>
              </View>
            </View>
          </LinearGradient>

          <View style={{ marginTop: 14, flexDirection: 'row', gap: 8 }}>
            {ACTIONS.map((a, i) => (
              <Pressable
                key={i}
                onPress={() => nav.navigate(a.route)}
                style={{
                  flex: 1,
                  paddingVertical: 14,
                  paddingHorizontal: 8,
                  borderRadius: 16,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: colors.hairline,
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    backgroundColor: palette.p50,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <a.I size={16} color={palette.p600} strokeWidth={1.7} />
                </View>
                <Text style={{ fontSize: 11, fontWeight: '600' }}>{a.l}</Text>
              </Pressable>
            ))}
          </View>

          <View
            style={{
              marginTop: 18,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Eyebrow>Recent activity</Eyebrow>
            <Pressable onPress={() => nav.navigate('TransactionHistory')}>
              <Text style={{ fontSize: 12, color: palette.p600, fontWeight: '600' }}>See all</Text>
            </Pressable>
          </View>
          <View style={{ marginTop: 8 }}>
            {RECENT.map((t, i) => (
              <View
                key={i}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  paddingVertical: 12,
                  borderBottomWidth: i < RECENT.length - 1 ? 1 : 0,
                  borderBottomColor: colors.hairline,
                }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 12,
                    backgroundColor: t.bg,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <t.I size={15} color={t.c} strokeWidth={1.7} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', fontSize: 13 }}>{t.t}</Text>
                  <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{t.s}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text
                    style={{
                      fontFamily: 'Courier',
                      fontWeight: '700',
                      fontSize: 13,
                      color: t.a.startsWith('+') ? colors.success : colors.ink,
                    }}
                  >
                    {t.a}
                  </Text>
                  <Text style={{ fontSize: 10, color: colors.ink50, marginTop: 2 }}>{t.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
