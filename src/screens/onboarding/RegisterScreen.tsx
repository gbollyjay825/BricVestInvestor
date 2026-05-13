import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Field } from '@/components/Field';
import { colors, palette } from '@/theme/tokens';

export function RegisterScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="Create account" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Display size={28} weight="600">
          Let's get{'\n'}you started.
        </Display>
        <Text style={{ marginTop: 6, fontSize: 14, color: colors.ink50 }}>
          Already a member? <Text style={{ color: palette.p600, fontWeight: '600' }}>Sign in</Text>
        </Text>
        <View style={{ marginTop: 24, gap: 14 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Field label="First name" placeholder="Chidi" />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Last name" placeholder="Okonkwo" />
            </View>
          </View>
          <Field label="Email" placeholder="chidi@email.com" type="email" />
          <Field label="Phone" placeholder="80 1234 5678" prefix="+234" type="tel" />
          <Field
            label="Password"
            placeholder="••••••••"
            type="password"
            right={<Text style={{ fontSize: 12, color: palette.p600, fontWeight: '600' }}>Show</Text>}
          />
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {[1, 1, 1, 0].map((s, i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: s ? palette.p500 : '#E5E5E5',
                }}
              />
            ))}
          </View>
          <Text style={{ fontSize: 12, color: colors.ink50, marginTop: -8 }}>
            Strong — 8+ chars, 1 number, 1 uppercase
          </Text>
        </View>
        <Text style={{ marginTop: 24, fontSize: 12, color: colors.ink50, lineHeight: 18 }}>
          By continuing you agree to our{' '}
          <Text style={{ color: palette.p600, fontWeight: '600' }}>Terms</Text> and{' '}
          <Text style={{ color: palette.p600, fontWeight: '600' }}>Privacy Policy</Text>.
        </Text>
        <View style={{ marginTop: 16 }}>
          <Btn onPress={() => nav.navigate('KycIntro')}>Create account</Btn>
        </View>
      </View>
    </Screen>
  );
}
