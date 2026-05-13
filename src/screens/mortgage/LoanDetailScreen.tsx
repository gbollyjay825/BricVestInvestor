import { View, Text } from 'react-native';
import { ExternalLink, Share2 } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

const KEY_TERMS = [
  ['Loan amount', '₦85,000,000'],
  ['Down payment required', '₦12,750,000 (15%)'],
  ['Processing fee', '₦1,275,000 (1.5%)'],
  ['Total interest', '₦93,040,000'],
  ['Total repayment', '₦178,040,000'],
  ['Insurance', 'Life cover included'],
];

const AMORT = [
  ['1', '321K', '1.17M', '84.68M'],
  ['12', '376K', '1.12M', '83.31M'],
  ['60', '728K', '764K', '54.93M'],
  ['120', '1.47M', '20K', '0'],
];

export function LoanDetailScreen() {
  return (
    <Screen>
      <PageHeader
        title="Loan offer"
        right={<Share2 size={18} color={colors.ink} strokeWidth={1.7} />}
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        <View
          style={{
            padding: 22,
            borderRadius: 22,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                backgroundColor: '#E97917',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16 }}>GT</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600', fontSize: 16 }}>GTBank Mortgage</Text>
              <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 2 }}>
                Offer expires in 14 days
              </Text>
            </View>
            <Pill tone="success" size="xs">Best</Pill>
          </View>
          <View style={{ marginTop: 18, flexDirection: 'row', gap: 10 }}>
            {[
              ['Rate', '16.5%', 'p.a. fixed'],
              ['Tenure', '120', 'months'],
              ['Monthly', '₦1.49M', 'principal+int.'],
            ].map((s, i) => (
              <View key={i} style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: colors.ink50,
                    letterSpacing: 0.4,
                    textTransform: 'uppercase',
                  }}
                >
                  {s[0]}
                </Text>
                <Text style={{ fontSize: 17, fontWeight: '700', marginTop: 4 }}>{s[1]}</Text>
                <Text style={{ fontSize: 10, color: colors.ink50, marginTop: 1 }}>{s[2]}</Text>
              </View>
            ))}
          </View>
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Key terms</Eyebrow>
        <Card>
          {KEY_TERMS.map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 10,
                borderBottomWidth: i < KEY_TERMS.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <Text style={{ color: colors.ink70, fontSize: 13 }}>{r[0]}</Text>
              <Text style={{ fontFamily: 'Courier', fontWeight: '600', fontSize: 13 }}>{r[1]}</Text>
            </View>
          ))}
        </Card>

        <Eyebrow style={{ marginTop: 18, marginBottom: 10 }}>Amortization preview</Eyebrow>
        <Card>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingVertical: 4,
              paddingBottom: 10,
              borderBottomWidth: 1,
              borderBottomColor: colors.hairline,
            }}
          >
            {['Month', 'Principal', 'Interest', 'Balance'].map((h, i) => (
              <Text
                key={h}
                style={{
                  fontSize: 11,
                  color: colors.ink50,
                  textTransform: 'uppercase',
                  letterSpacing: 0.3,
                  flex: i === 0 ? undefined : 1,
                  width: i === 0 ? 50 : undefined,
                  textAlign: i === 0 ? 'left' : 'right',
                }}
              >
                {h}
              </Text>
            ))}
          </View>
          {AMORT.map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                paddingVertical: 9,
                borderBottomWidth: i < AMORT.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              {r.map((c, j) => (
                <Text
                  key={j}
                  style={{
                    fontFamily: 'Courier',
                    fontSize: 12,
                    fontWeight: '600',
                    color: j === 0 ? colors.ink50 : colors.ink,
                    flex: j === 0 ? undefined : 1,
                    width: j === 0 ? 50 : undefined,
                    textAlign: j === 0 ? 'left' : 'right',
                  }}
                >
                  {c}
                </Text>
              ))}
            </View>
          ))}
        </Card>

        <View
          style={{
            marginTop: 14,
            padding: 12,
            borderRadius: 12,
            backgroundColor: palette.p50,
            borderWidth: 1,
            borderColor: palette.p100,
          }}
        >
          <Text style={{ fontSize: 11, color: palette.p800, lineHeight: 17 }}>
            <Text style={{ fontWeight: '700' }}>Note:</Text> Application redirects you to GTBank's secure portal. BricVest does not process or store loan documents.
          </Text>
        </View>
      </View>
      <View
        style={{
          position: 'absolute',
          bottom: 24,
          left: 20,
          right: 20,
          flexDirection: 'row',
          gap: 8,
        }}
      >
        <View style={{ flex: 1 }}>
          <Btn variant="ghost">Decline</Btn>
        </View>
        <View style={{ flex: 2 }}>
          <Btn iconRight={<ExternalLink size={16} color="#fff" strokeWidth={1.7} />}>
            Apply with GTBank
          </Btn>
        </View>
      </View>
    </Screen>
  );
}
