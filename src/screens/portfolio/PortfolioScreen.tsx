import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Download } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Card } from '@/components/Card';
import { Tabs } from '@/components/Tabs';
import { Spark } from '@/components/Spark';
import { ImgBox } from '@/components/ImgBox';
import { PROPERTIES } from '@/data/properties';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

const HOLDINGS = [
  { p: PROPERTIES[0], sqm: 18, invested: 26622000, current: 31180000 },
  { p: PROPERTIES[1], sqm: 8.2, invested: 8200000, current: 9120000 },
  { p: PROPERTIES[3], sqm: 32, invested: 14400000, current: 16280000 },
];

const RANGE = ['1M', '3M', '9M', '1Y'];

export function PortfolioScreen() {
  const nav = useNavigation<any>();
  const [tab, setTab] = useState('overview');
  const [range, setRange] = useState('9M');
  const total = HOLDINGS.reduce((a, b) => a + b.current, 0);
  const inv = HOLDINGS.reduce((a, b) => a + b.invested, 0);
  const ret = total - inv;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        <PageHeader
          title="Portfolio"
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
              <Download size={18} color={colors.ink} strokeWidth={1.7} />
            </View>
          }
        />
        <View style={{ paddingHorizontal: 20 }}>
          <LinearGradient
            colors={[palette.p800, palette.p600, palette.p500]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0.6, y: 1 }}
            style={{
              padding: 22,
              borderRadius: 24,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: -40,
                right: -40,
                width: 200,
                height: 200,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            />
            <Eyebrow color="rgba(255,255,255,0.65)">Total portfolio value</Eyebrow>
            <Display size={40} weight="600" color="#fff" style={{ marginTop: 6 }}>
              {fmt.ngnShort(total)}
            </Display>
            <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View
                style={{
                  backgroundColor: 'rgba(16,185,129,0.25)',
                  paddingVertical: 4,
                  paddingHorizontal: 10,
                  borderRadius: 999,
                }}
              >
                <Text style={{ color: '#A7F3D0', fontSize: 12, fontWeight: '600', fontFamily: 'Courier' }}>
                  ↑ +{((ret / inv) * 100).toFixed(1)}%
                </Text>
              </View>
              <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
                +{fmt.ngnShort(ret)} all-time
              </Text>
            </View>
            <View style={{ marginTop: 22, flexDirection: 'row', gap: 8 }}>
              {[
                { l: 'Active', v: `${HOLDINGS.length}` },
                { l: 'Invested', v: fmt.ngnShort(inv) },
                { l: 'Pending returns', v: '₦1.9M' },
              ].map((s, i) => (
                <View
                  key={i}
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    paddingHorizontal: 12,
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      color: 'rgba(255,255,255,0.65)',
                      textTransform: 'uppercase',
                      letterSpacing: 0.4,
                    }}
                  >
                    {s.l}
                  </Text>
                  <Text style={{ marginTop: 4, fontSize: 16, fontWeight: '700', color: '#fff' }}>{s.v}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>

          <Card style={{ marginTop: 16 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'baseline',
                justifyContent: 'space-between',
              }}
            >
              <Eyebrow>9-month trend</Eyebrow>
              <View style={{ flexDirection: 'row', gap: 4 }}>
                {RANGE.map((r) => (
                  <Pressable
                    key={r}
                    onPress={() => setRange(r)}
                    style={{
                      paddingVertical: 4,
                      paddingHorizontal: 8,
                      borderRadius: 6,
                      backgroundColor: range === r ? colors.ink : 'transparent',
                    }}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '600', color: range === r ? '#fff' : colors.ink50 }}>
                      {r}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            <View style={{ marginTop: 12 }}>
              <Spark
                data={[42, 44, 43, 46, 49, 51, 50, 54, 57]}
                w={300}
                h={90}
                color={palette.p500}
                fill={palette.p500}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'].map((m) => (
                  <Text key={m} style={{ fontSize: 10, color: colors.ink50 }}>
                    {m}
                  </Text>
                ))}
              </View>
            </View>
          </Card>

          <Tabs
            items={[
              { id: 'overview', label: 'Holdings' },
              { id: 'returns', label: 'Returns' },
              { id: 'cert', label: 'Certificates' },
            ]}
            value={tab}
            onChange={setTab}
            style={{ marginTop: 18 }}
          />

          <View style={{ marginTop: 14, gap: 10 }}>
            {HOLDINGS.map((h, i) => {
              const pct = ((h.current - h.invested) / h.invested) * 100;
              return (
                <Pressable
                  key={i}
                  onPress={() => nav.navigate('PortfolioProperty', { id: h.p.id })}
                  style={{
                    padding: 12,
                    borderRadius: 18,
                    backgroundColor: '#fff',
                    borderWidth: 1,
                    borderColor: colors.hairline,
                    flexDirection: 'row',
                    gap: 12,
                  }}
                >
                  <ImgBox src={h.p.img} h={84} w={84} r={12} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: '600', fontSize: 13 }} numberOfLines={1}>
                      {h.p.title}
                    </Text>
                    <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
                      {h.sqm} sqm · {h.p.location.split(',')[0]}
                    </Text>
                    <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
                      <Text style={{ fontSize: 17, fontWeight: '700' }}>{fmt.ngnShort(h.current)}</Text>
                      <Text
                        style={{
                          fontFamily: 'Courier',
                          fontSize: 12,
                          color: pct >= 0 ? colors.success : colors.error,
                          fontWeight: '600',
                        }}
                      >
                        {pct >= 0 ? '↑' : '↓'} {Math.abs(pct).toFixed(1)}%
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
