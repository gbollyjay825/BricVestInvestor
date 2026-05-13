import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { Stepper } from '@/components/Stepper';
import { colors, palette } from '@/theme/tokens';

const TENURES = ['12', '24', '36', '60', '84', '120', '180', '240'];

const EMPLOYMENTS = [
  { v: 'employed', l: 'Employed', s: 'Salary or contract' },
  { v: 'self', l: 'Self-employed', s: 'Freelance or consultancy' },
  { v: 'business', l: 'Business owner', s: 'Registered company' },
];

export function MortgagePrequalScreen() {
  const nav = useNavigation<any>();
  const [tenure, setTenure] = useState('120');
  const [emp, setEmp] = useState('employed');
  return (
    <Screen>
      <PageHeader title="Pre-qualify" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        <View style={{ paddingTop: 4, paddingBottom: 16 }}>
          <Stepper current={2} total={4} />
        </View>

        <Display size={24} weight="600">
          Loan details
        </Display>
        <Text style={{ fontSize: 13, color: colors.ink50, marginTop: 4 }}>
          This won't affect your credit score.
        </Text>

        <Eyebrow style={{ marginTop: 20, marginBottom: 8 }}>Desired loan amount</Eyebrow>
        <View
          style={{
            paddingVertical: 16,
            paddingHorizontal: 18,
            borderRadius: 16,
            backgroundColor: '#fff',
            borderWidth: 1.5,
            borderColor: palette.p500,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
            <Text style={{ fontSize: 16, color: colors.ink50, fontWeight: '600' }}>₦</Text>
            <Text style={{ fontSize: 32, fontWeight: '600' }}>85,000,000</Text>
          </View>
        </View>
        <View style={{ marginTop: 14, paddingHorizontal: 4 }}>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: '#E5E5E5' }}>
            <View
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: 6,
                width: '42%',
                borderRadius: 3,
                backgroundColor: palette.p500,
              }}
            />
            <View
              style={{
                position: 'absolute',
                left: '42%',
                top: -7,
                marginLeft: -10,
                width: 20,
                height: 20,
                borderRadius: 999,
                backgroundColor: '#fff',
                borderWidth: 4,
                borderColor: palette.p500,
              }}
            />
          </View>
          <View
            style={{
              marginTop: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ fontFamily: 'Courier', fontSize: 11, color: colors.ink50 }}>₦5M</Text>
            <Text style={{ fontFamily: 'Courier', fontSize: 11, color: colors.ink50 }}>₦200M</Text>
          </View>
        </View>

        <Eyebrow style={{ marginTop: 20, marginBottom: 8 }}>Tenure</Eyebrow>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
          {TENURES.map((t) => {
            const a = t === tenure;
            return (
              <Pressable
                key={t}
                onPress={() => setTenure(t)}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 14,
                  borderRadius: 12,
                  backgroundColor: a ? palette.p500 : '#fff',
                  borderWidth: 1,
                  borderColor: a ? palette.p500 : colors.hairline,
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: a ? '#fff' : colors.ink }}>
                  {t} mo
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Eyebrow style={{ marginTop: 20, marginBottom: 8 }}>Employment</Eyebrow>
        <View style={{ gap: 8 }}>
          {EMPLOYMENTS.map((o) => {
            const a = o.v === emp;
            return (
              <Pressable
                key={o.v}
                onPress={() => setEmp(o.v)}
                style={{
                  padding: 13,
                  borderRadius: 14,
                  backgroundColor: '#fff',
                  borderWidth: 1.5,
                  borderColor: a ? palette.p500 : colors.hairline,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <View
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    borderWidth: 1.5,
                    borderColor: a ? palette.p500 : colors.ink15,
                    backgroundColor: a ? palette.p500 : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {a ? <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#fff' }} /> : null}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '600', fontSize: 14 }}>{o.l}</Text>
                  <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 1 }}>{o.s}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Eyebrow style={{ marginTop: 18, marginBottom: 8 }}>Monthly income</Eyebrow>
        <View
          style={{
            paddingVertical: 14,
            paddingHorizontal: 16,
            borderRadius: 14,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            flexDirection: 'row',
            alignItems: 'baseline',
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600' }}>₦2,800,000</Text>
          <Text style={{ color: colors.ink50, fontSize: 12, fontWeight: '500', marginLeft: 8 }}>
            / month
          </Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('LoanOffers')}>See matching offers</Btn>
      </View>
    </Screen>
  );
}
