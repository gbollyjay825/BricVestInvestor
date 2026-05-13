import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShieldCheck } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Field } from '@/components/Field';
import { colors, palette } from '@/theme/tokens';

export function LoginScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader title="Sign in" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Display size={32} weight="600">
          Welcome back.
        </Display>
        <Text style={{ marginTop: 6, fontSize: 14, color: colors.ink50 }}>
          Sign in to continue investing.
        </Text>
        <View style={{ marginTop: 28, gap: 14 }}>
          <Field label="Email" placeholder="chidi@email.com" type="email" />
          <Field label="Password" placeholder="••••••••" type="password" />
          <Text style={{ textAlign: 'right', fontSize: 13, fontWeight: '600', color: palette.p600 }}>
            Forgot password?
          </Text>
        </View>
        <View style={{ marginTop: 24, gap: 10 }}>
          <Btn onPress={() => nav.replace('Main')}>Sign in</Btn>
          <Btn variant="secondary" icon={<ShieldCheck size={18} color={colors.ink} strokeWidth={1.7} />}>
            Use Face ID
          </Btn>
        </View>
        <Text style={{ marginTop: 32, textAlign: 'center', fontSize: 13, color: colors.ink50 }}>
          New here?{' '}
          <Text style={{ color: palette.p600, fontWeight: '600' }}>Create account</Text>
        </Text>
      </View>
    </Screen>
  );
}
