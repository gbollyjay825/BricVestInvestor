import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight, ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Field } from '@/components/Field';
import { Eyebrow } from '@/components/Eyebrow';
import { Stepper } from '@/components/Stepper';
import { colors, palette } from '@/theme/tokens';

export function KycBvnScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="BVN" right={<Eyebrow>Step 1 / 4</Eyebrow>} />
      <Stepper current={1} total={4} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
        <Display size={28} weight="600">
          Verify your{'\n'}BVN
        </Display>
        <Text style={{ marginTop: 8, fontSize: 14, color: colors.ink50, lineHeight: 21 }}>
          Dial <Text style={{ fontFamily: 'Courier', color: colors.ink, fontWeight: '600' }}>*565*0#</Text> on the phone linked to your bank to retrieve it.
        </Text>
        <View style={{ marginTop: 28 }}>
          <Field label="11-digit BVN" placeholder="2 2 1 4 5 5 6 7 8 9 0" type="tel" />
        </View>
        <View
          style={{
            marginTop: 16,
            padding: 14,
            borderRadius: 14,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            flexDirection: 'row',
            gap: 10,
          }}
        >
          <ShieldCheck size={18} color={palette.p600} strokeWidth={1.7} />
          <Text style={{ flex: 1, fontSize: 12, color: colors.ink70, lineHeight: 18 }}>
            <Text style={{ fontWeight: '700' }}>Read-only lookup.</Text> BricVest never accesses your bank balance or transactions.
          </Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn
          onPress={() => nav.navigate('KycDocument')}
          iconRight={<ArrowRight size={20} color="#fff" />}
        >
          Continue
        </Btn>
      </View>
    </Screen>
  );
}
