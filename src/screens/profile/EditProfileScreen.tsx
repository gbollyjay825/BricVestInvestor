import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, Lock } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { colors, palette } from '@/theme/tokens';

const FIELDS = [
  { l: 'First name', v: 'Chidi' },
  { l: 'Last name', v: 'Okonkwo' },
  { l: 'Email', v: 'chidi@okonkwo.io', lock: true },
  { l: 'Phone', v: '+234 803 421 7180' },
  { l: 'Country', v: 'Nigeria', icon: '🇳🇬' },
];

export function EditProfileScreen() {
  return (
    <Screen>
      <PageHeader
        title="Edit profile"
        right={<Text style={{ color: palette.p600, fontWeight: '600', fontSize: 14 }}>Save</Text>}
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center' }}>
        <View style={{ position: 'relative', marginTop: 4 }}>
          <LinearGradient
            colors={['#FCD34D', '#F59E0B']}
            style={{
              width: 100,
              height: 100,
              borderRadius: 999,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 38, fontWeight: '700', color: '#fff' }}>C</Text>
          </LinearGradient>
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 32,
              height: 32,
              borderRadius: 999,
              backgroundColor: palette.p500,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 3,
              borderColor: colors.bg,
            }}
          >
            <Camera size={14} color="#fff" strokeWidth={1.7} />
          </View>
        </View>
        <Text style={{ marginTop: 8, fontSize: 12, color: colors.ink50 }}>Tap to change photo</Text>

        <View style={{ marginTop: 28, width: '100%' }}>
          {FIELDS.map((f, i) => (
            <View key={i} style={{ marginBottom: 12 }}>
              <Text style={{ fontSize: 12, color: colors.ink50, marginBottom: 6, paddingLeft: 4 }}>
                {f.l}
              </Text>
              <View
                style={{
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  borderRadius: 14,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: colors.hairline,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {f.icon ? <Text>{f.icon}</Text> : null}
                <Text style={{ flex: 1, fontSize: 15, fontWeight: '500' }}>{f.v}</Text>
                {f.lock ? <Lock size={14} color={colors.ink30} strokeWidth={1.7} /> : null}
              </View>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
