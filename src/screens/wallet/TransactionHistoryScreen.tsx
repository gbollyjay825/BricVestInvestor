import { useState } from 'react';
import { View, Text } from 'react-native';
import {
  Award,
  ArrowDownRight,
  ArrowRightLeft,
  ArrowUpRight,
  Filter,
  Settings,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Tabs } from '@/components/Tabs';
import { colors, palette } from '@/theme/tokens';

const TXNS = [
  {
    d: 'Today',
    items: [
      {
        I: ArrowDownRight,
        c: colors.success,
        bg: colors.successBg,
        t: 'Rental distribution',
        s: 'Lekki Waterfront · H2 2025',
        a: '+₦942,000',
        ref: 'DST-242819',
        cat: 'returns',
        status: 'completed',
      },
    ],
  },
  {
    d: 'Yesterday',
    items: [
      {
        I: Award,
        c: palette.p600,
        bg: palette.p50,
        t: 'Investment',
        s: 'Ikoyi Square Tower',
        a: '−₦8,200,000',
        ref: 'INV-983A2C',
        cat: 'investments',
        status: 'completed',
      },
      {
        I: Settings,
        c: colors.ink70,
        bg: '#F3F3F2',
        t: 'Management fee',
        s: 'Quarterly · Q4 2025',
        a: '−₦18,400',
        ref: 'FEE-1A04',
        cat: 'fees',
        status: 'completed',
      },
    ],
  },
  {
    d: 'This week',
    items: [
      {
        I: ArrowRightLeft,
        c: '#3B82F6',
        bg: '#DBEAFE',
        t: 'FX conversion',
        s: '$5,000 → ₦7,462,500',
        a: '+₦7,462,500',
        ref: 'FX-2C0928',
        cat: 'conversions',
        status: 'completed',
      },
      {
        I: ArrowDownRight,
        c: colors.success,
        bg: colors.successBg,
        t: 'Wallet top-up',
        s: 'GTBank ••4218',
        a: '+₦15,000,000',
        ref: 'TUP-19403E',
        cat: 'topups',
        status: 'completed',
      },
      {
        I: ArrowUpRight,
        c: colors.warn,
        bg: colors.warnBg,
        t: 'Withdrawal',
        s: 'GTBank ••4218',
        a: '−₦2,000,000',
        ref: 'WDR-A2917',
        cat: 'withdrawals',
        status: 'processing',
      },
    ],
  },
];

export function TransactionHistoryScreen() {
  const [tab, setTab] = useState('all');
  return (
    <Screen>
      <PageHeader title="Activity" right={<Filter size={18} color={colors.ink} strokeWidth={1.7} />} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Tabs
          items={[
            { id: 'all', label: 'All' },
            { id: 'investments', label: 'Invest' },
            { id: 'returns', label: 'Returns' },
            { id: 'topups', label: 'Top-ups' },
            { id: 'withdrawals', label: 'Withdraw' },
            { id: 'conversions', label: 'FX' },
          ]}
          value={tab}
          onChange={setTab}
          scroll
        />
        <View style={{ marginTop: 14 }}>
          {TXNS.map((day, gi) => {
            const items = day.items.filter((t) => tab === 'all' || t.cat === tab);
            if (items.length === 0) return null;
            return (
              <View key={gi} style={{ marginBottom: 18 }}>
                <Eyebrow>{day.d}</Eyebrow>
                <View style={{ marginTop: 6 }}>
                  {items.map((t, i) => (
                    <View
                      key={i}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                        paddingVertical: 12,
                        borderBottomWidth: 1,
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
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                          <Text style={{ fontWeight: '600', fontSize: 13 }}>{t.t}</Text>
                          {t.status === 'processing' ? <Pill tone="warn" size="xs">Processing</Pill> : null}
                        </View>
                        <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
                          {t.s} · <Text style={{ fontFamily: 'Courier' }}>{t.ref}</Text>
                        </Text>
                      </View>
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
                    </View>
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}
