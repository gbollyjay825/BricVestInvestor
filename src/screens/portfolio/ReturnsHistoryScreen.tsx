import { useState } from 'react';
import { View, Text } from 'react-native';
import { Key, BarChart3, Gift } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Card } from '@/components/Card';
import { Tabs } from '@/components/Tabs';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

const RETURNS = [
  { type: 'rental', I: Key, c: '#10B981', bg: colors.successBg, prop: 'Lekki Waterfront', period: 'H2 2025', date: '15 Dec 2025', amt: 942000 },
  { type: 'capital', I: BarChart3, c: palette.p600, bg: palette.p50, prop: 'Lekki Waterfront', period: 'Capital gain', date: '12 Dec 2025', amt: 1280000 },
  { type: 'rental', I: Key, c: '#10B981', bg: colors.successBg, prop: 'Ikoyi Square Tower', period: 'H2 2025', date: '15 Dec 2025', amt: 386000 },
  { type: 'dividend', I: Gift, c: '#3B82F6', bg: '#DBEAFE', prop: 'Abuja Maitama', period: 'Special dividend', date: '01 Dec 2025', amt: 124000 },
  { type: 'rental', I: Key, c: '#10B981', bg: colors.successBg, prop: 'Lekki Waterfront', period: 'H1 2025', date: '15 Jun 2025', amt: 720500 },
  { type: 'dividend', I: Gift, c: '#3B82F6', bg: '#DBEAFE', prop: 'Lekki Waterfront', period: 'Q1 2025', date: '02 Apr 2025', amt: 281900 },
];

export function ReturnsHistoryScreen() {
  const [tab, setTab] = useState('all');
  const list = RETURNS.filter((r) => tab === 'all' || r.type === tab);
  return (
    <Screen>
      <PageHeader title="Returns" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Card>
          <Eyebrow>Total received this year</Eyebrow>
          <Display size={36} weight="600" style={{ marginTop: 6 }}>
            {fmt.ngnShort(3733900)}
          </Display>
          <Text style={{ marginTop: 6, fontSize: 12, color: colors.ink50 }}>
            6 payments across 3 properties
          </Text>
        </Card>

        <Tabs
          items={[
            { id: 'all', label: 'All' },
            { id: 'rental', label: 'Rental' },
            { id: 'capital', label: 'Capital' },
            { id: 'dividend', label: 'Dividend' },
          ]}
          value={tab}
          onChange={setTab}
          style={{ marginTop: 16 }}
        />

        <View style={{ marginTop: 14 }}>
          {list.map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: r.bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <r.I size={16} color={r.c} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{r.prop}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
                  {r.period} · {r.date}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontFamily: 'Courier', fontWeight: '700', color: colors.success, fontSize: 14 }}>
                  +{fmt.ngnShort(r.amt)}
                </Text>
                <Text style={{ fontSize: 10, color: colors.ink50, marginTop: 2, textTransform: 'capitalize' }}>
                  {r.type}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
