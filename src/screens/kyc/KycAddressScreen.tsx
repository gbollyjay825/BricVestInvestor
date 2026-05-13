import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronDown, ChevronRight, Upload } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Field } from '@/components/Field';
import { Eyebrow } from '@/components/Eyebrow';
import { Stepper } from '@/components/Stepper';
import { colors, palette } from '@/theme/tokens';

export function KycAddressScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="Address" right={<Eyebrow>Step 4 / 4</Eyebrow>} />
      <Stepper current={4} total={4} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 }}>
        <Display size={28} weight="600">
          Where do{'\n'}you live?
        </Display>
        <View style={{ marginTop: 24, gap: 14 }}>
          <Field label="Street address" placeholder="14 Glover Road" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1.4 }}>
              <Field label="City / LGA" placeholder="Ikoyi" />
            </View>
            <View style={{ flex: 1 }}>
              <Field
                label="State"
                placeholder="Lagos"
                right={<ChevronDown size={16} color={colors.ink50} />}
              />
            </View>
          </View>
          <Field label="Postal code (optional)" placeholder="101233" />
          <View style={{ marginTop: 4 }}>
            <Eyebrow>Proof of address · optional</Eyebrow>
            <View
              style={{
                marginTop: 8,
                padding: 14,
                borderRadius: 14,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: palette.p50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Upload size={18} color={palette.p600} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>Utility bill or bank statement</Text>
                <Text style={{ fontSize: 12, color: colors.ink50 }}>
                  Speeds up your review · ≤ 3 months old
                </Text>
              </View>
              <ChevronRight size={16} color={colors.ink50} />
            </View>
          </View>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.replace('KycStatus')}>Submit for review</Btn>
      </View>
    </Screen>
  );
}
