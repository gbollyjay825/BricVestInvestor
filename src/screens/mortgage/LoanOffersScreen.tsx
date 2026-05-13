import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight, Filter, Sparkles } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Pill } from '@/components/Pill';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

const OFFERS = [
  {
    lender: 'GTBank',
    logo: 'GT',
    color: '#E97917',
    rate: 16.5,
    tenure: 120,
    monthly: 1492000,
    fee: 1.5,
    tags: ['Best rate', 'Quick decision'],
    best: true,
  },
  {
    lender: 'Access Bank',
    logo: 'AB',
    color: '#003C7E',
    rate: 17.2,
    tenure: 120,
    monthly: 1538000,
    fee: 1.0,
    tags: ['Life insurance', 'Top up later'],
  },
  {
    lender: 'Stanbic IBTC',
    logo: 'ST',
    color: '#0033A0',
    rate: 17.8,
    tenure: 180,
    monthly: 1318000,
    fee: 1.25,
    tags: ['Lower monthly', 'Longer tenure'],
  },
  {
    lender: 'Zenith Bank',
    logo: 'ZB',
    color: '#E60012',
    rate: 18.4,
    tenure: 120,
    monthly: 1605000,
    fee: 1.75,
    tags: ['Flexible repayment'],
  },
];

export function LoanOffersScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader
        title="Your offers"
        right={<Filter size={18} color={colors.ink} strokeWidth={1.7} />}
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Card style={{ backgroundColor: palette.p50, borderColor: palette.p100 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} color={palette.p600} fill={palette.p600} strokeWidth={1.7} />
            <View>
              <Text style={{ fontWeight: '600', fontSize: 13, color: palette.p800 }}>
                4 lenders matched
              </Text>
              <Text style={{ fontSize: 11, color: palette.p700, marginTop: 2 }}>
                For ₦85M over 120 months · valid 14 days
              </Text>
            </View>
          </View>
        </Card>

        <View style={{ marginTop: 14, gap: 10 }}>
          {OFFERS.map((o, i) => (
            <Pressable
              key={i}
              onPress={() => nav.navigate('LoanDetail')}
              style={{
                padding: 16,
                borderRadius: 20,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: o.color,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: '#fff', fontWeight: '700', fontSize: 14 }}>{o.logo}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', fontSize: 14 }}>{o.lender}</Text>
                  <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
                    {o.tenure} months · {o.fee}% fee
                  </Text>
                </View>
                {o.best ? <Pill tone="success" size="xs">Best</Pill> : null}
              </View>
              <View style={{ marginTop: 14, flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: colors.ink50,
                      letterSpacing: 0.4,
                      textTransform: 'uppercase',
                    }}
                  >
                    Rate
                  </Text>
                  <Text style={{ fontSize: 22, fontWeight: '700', marginTop: 2 }}>
                    {o.rate}%
                    <Text style={{ fontSize: 11, color: colors.ink50, fontWeight: '500' }}> p.a.</Text>
                  </Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: colors.ink50,
                      letterSpacing: 0.4,
                      textTransform: 'uppercase',
                    }}
                  >
                    Monthly
                  </Text>
                  <Text style={{ fontSize: 22, fontWeight: '700', marginTop: 2 }}>
                    {fmt.ngnShort(o.monthly)}
                  </Text>
                </View>
              </View>
              <View style={{ marginTop: 12, flexDirection: 'row', gap: 4, flexWrap: 'wrap' }}>
                {o.tags.map((t) => (
                  <Pill key={t} tone="neutral" size="xs">
                    {t}
                  </Pill>
                ))}
              </View>
              <View
                style={{
                  marginTop: 12,
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: colors.hairline,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 12, color: colors.ink50 }}>View full terms</Text>
                <ArrowRight size={16} color={palette.p600} strokeWidth={1.7} />
              </View>
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}
