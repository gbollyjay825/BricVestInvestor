import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Award, ArrowDownRight, Share2 } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Card } from '@/components/Card';
import { ImgBox } from '@/components/ImgBox';
import { Btn } from '@/components/Btn';
import { PROPERTIES } from '@/data/properties';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

const DISTRIBUTIONS = [
  { p: 'H2 2025 · Rental', d: '15 Dec 2025', a: 942000 },
  { p: 'H1 2025 · Rental', d: '15 Jun 2025', a: 720500 },
  { p: 'Dividend · Q1 2025', d: '02 Apr 2025', a: 281900 },
];

export function PortfolioPropertyScreen() {
  const nav = useNavigation<any>();
  const h = { p: PROPERTIES[0], sqm: 18, invested: 26622000, current: 31180000 };
  const pct = ((h.current - h.invested) / h.invested) * 100;
  return (
    <Screen>
      <PageHeader title="" right={<Share2 size={18} color={colors.ink} strokeWidth={1.7} />} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <ImgBox src={h.p.img} h={170} r={20} />
        <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Pill tone="success" size="xs">● Active</Pill>
          <Pill tone="brand" size="xs">BricVest Verified</Pill>
        </View>
        <Display size={26} weight="600" style={{ marginTop: 8 }}>
          {h.p.title}
        </Display>
        <Text style={{ fontSize: 13, color: colors.ink50, marginTop: 2 }}>{h.p.location}</Text>

        <View
          style={{
            marginTop: 18,
            padding: 18,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Eyebrow>Your ownership</Eyebrow>
            <Display size={32} weight="600" style={{ marginTop: 4 }}>
              18 sqm
            </Display>
            <Text style={{ fontSize: 12, color: colors.ink50 }}>0.429% of property</Text>
          </View>
          <LinearGradient
            colors={[palette.p600, palette.p400]}
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Award size={28} color="#fff" strokeWidth={1.7} />
          </LinearGradient>
        </View>

        <View style={{ marginTop: 14, flexDirection: 'row', gap: 10 }}>
          <Card style={{ flex: 1 }}>
            <Eyebrow>Current value</Eyebrow>
            <Text style={{ fontSize: 20, fontWeight: '700', marginTop: 4 }}>{fmt.ngnShort(h.current)}</Text>
            <Text style={{ fontSize: 11, color: colors.success, fontWeight: '600', marginTop: 2 }}>
              ↑ {pct.toFixed(1)}% gain
            </Text>
          </Card>
          <Card style={{ flex: 1 }}>
            <Eyebrow>Unrealized gain</Eyebrow>
            <Text style={{ fontSize: 20, fontWeight: '700', marginTop: 4, color: colors.success }}>
              +{fmt.ngnShort(h.current - h.invested)}
            </Text>
            <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>since 14 Mar 2025</Text>
          </Card>
        </View>

        <Card style={{ marginTop: 14 }}>
          <Eyebrow style={{ marginBottom: 10 }}>Investment breakdown</Eyebrow>
          {[
            ['Amount invested', fmt.ngn(26100000)],
            ['Management fee paid', fmt.ngn(391500)],
            ['Escrow fee paid', fmt.ngn(130500)],
            ['Distributions received', '+ ₦1,944,400', colors.success],
          ].map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 8,
                borderBottomWidth: i < 3 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <Text style={{ color: colors.ink70, fontSize: 13 }}>{r[0]}</Text>
              <Text style={{ fontFamily: 'Courier', fontWeight: '600', fontSize: 13, color: r[2] ?? colors.ink }}>
                {r[1]}
              </Text>
            </View>
          ))}
        </Card>

        <Card style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Eyebrow>Distributions received</Eyebrow>
            <Text style={{ fontSize: 11, color: palette.p600, fontWeight: '600' }}>3 payments</Text>
          </View>
          {DISTRIBUTIONS.map((d, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                paddingVertical: 10,
                borderBottomWidth: i < DISTRIBUTIONS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  backgroundColor: colors.successBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArrowDownRight size={14} color={colors.success} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontWeight: '600' }}>{d.p}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50 }}>{d.d}</Text>
              </View>
              <Text style={{ fontFamily: 'Courier', fontWeight: '700', fontSize: 13, color: colors.success }}>
                +{fmt.ngnShort(d.a)}
              </Text>
            </View>
          ))}
        </Card>

        <View style={{ marginTop: 20, flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Btn
              variant="ghost"
              icon={<Award size={16} color={palette.p600} strokeWidth={1.7} />}
              onPress={() => nav.navigate('OwnershipCert')}
            >
              Certificate
            </Btn>
          </View>
          <View style={{ flex: 1 }}>
            <Btn icon={<ArrowDownRight size={16} color="#fff" />}>Withdraw</Btn>
          </View>
        </View>
      </View>
    </Screen>
  );
}
