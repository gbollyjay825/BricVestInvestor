import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { palette } from '@/theme/tokens';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';

export function SplashScreen() {
  const nav = useNavigation<any>();
  return (
    <Pressable style={{ flex: 1 }} onPress={() => nav.replace('Onboarding')}>
      <LinearGradient
        colors={[palette.p600, palette.p800, palette.p700]}
        start={{ x: 0.3, y: 0.2 }}
        end={{ x: 0.8, y: 0.8 }}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View
            style={{
              width: 112,
              height: 112,
              borderRadius: 28,
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.18)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                backgroundColor: '#fff',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 32, fontWeight: '800', color: palette.p700, letterSpacing: -1 }}>
                B
              </Text>
            </View>
          </View>
          <View style={{ marginTop: 28, alignItems: 'center' }}>
            <Display size={36} weight="700" color="#fff" style={{ letterSpacing: 4 }}>
              BRICVEST
            </Display>
            <Eyebrow color="rgba(255,255,255,0.6)" style={{ marginTop: 10, letterSpacing: 4 }}>
              AFRICAN REAL ESTATE
            </Eyebrow>
          </View>
        </SafeAreaView>
        <View
          style={{
            position: 'absolute',
            bottom: 56,
            left: 0,
            right: 0,
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={{
                width: i === 1 ? 18 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: `rgba(255,255,255,${i === 1 ? 0.9 : 0.3})`,
              }}
            />
          ))}
        </View>
      </LinearGradient>
    </Pressable>
  );
}
