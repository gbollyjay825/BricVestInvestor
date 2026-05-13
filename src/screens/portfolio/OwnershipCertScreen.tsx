import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { ChevronLeft, Share2, Download } from 'lucide-react-native';
import Svg, { Rect } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native';
import { Btn } from '@/components/Btn';
import { Logo } from '@/components/Logo';
import { palette } from '@/theme/tokens';

function QrPlaceholder({ size = 56 }: { size?: number }) {
  const dots = 8;
  const cell = size / dots;
  return (
    <View style={{ width: size, height: size, padding: 5, backgroundColor: '#fff', borderRadius: 8 }}>
      <Svg width={size - 10} height={size - 10}>
        {Array.from({ length: dots * dots }).map((_, i) => {
          const r = Math.floor(i / dots);
          const c = i % dots;
          const on = (r + c) % 2 === 0;
          return (
            <Rect
              key={i}
              x={c * cell}
              y={r * cell}
              width={cell}
              height={cell}
              fill={on ? '#000' : '#fff'}
            />
          );
        })}
      </Svg>
    </View>
  );
}

export function OwnershipCertScreen() {
  const nav = useNavigation<any>();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0D0D1A' }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Pressable
            onPress={() => nav.goBack()}
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: 'rgba(255,255,255,0.1)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ChevronLeft size={18} color="#fff" strokeWidth={2} />
          </Pressable>
          <Text style={{ color: '#fff', fontSize: 15, fontWeight: '600' }}>Certificate</Text>
          <View
            style={{
              width: 38,
              height: 38,
              borderRadius: 12,
              backgroundColor: 'rgba(255,255,255,0.1)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Share2 size={18} color="#fff" strokeWidth={1.7} />
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, paddingTop: 16 }}>
          <LinearGradient
            colors={['#4C1D95', '#5B21B6', '#7C3AED', '#A855F7']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 22,
              borderRadius: 22,
              overflow: 'hidden',
              shadowColor: palette.p500,
              shadowOpacity: 0.4,
              shadowOffset: { width: 0, height: 20 },
              shadowRadius: 30,
            }}
          >
            <View
              style={{
                position: 'absolute',
                top: -60,
                right: -60,
                width: 180,
                height: 180,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.08)',
              }}
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View>
                <Logo size={26} color="#fff" />
                <Text style={{ fontSize: 9, letterSpacing: 2, marginTop: 2, color: 'rgba(255,255,255,0.7)' }}>
                  AFRICA
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text
                  style={{
                    fontSize: 9,
                    letterSpacing: 1.5,
                    color: 'rgba(255,255,255,0.6)',
                    textTransform: 'uppercase',
                  }}
                >
                  Certificate of
                </Text>
                <Text
                  style={{
                    fontFamily: 'Georgia',
                    fontStyle: 'italic',
                    fontSize: 18,
                    color: '#fff',
                  }}
                >
                  Ownership
                </Text>
              </View>
            </View>
            <View
              style={{
                marginTop: 28,
                paddingTop: 22,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255,255,255,0.2)',
              }}
            >
              <Text style={{ fontSize: 10, letterSpacing: 1, color: 'rgba(255,255,255,0.6)' }}>
                THIS CERTIFIES THAT
              </Text>
              <Text
                style={{
                  fontFamily: 'Georgia',
                  fontSize: 24,
                  fontStyle: 'italic',
                  marginTop: 6,
                  color: '#fff',
                }}
              >
                Chidi Okonkwo
              </Text>
              <Text style={{ marginTop: 14, fontSize: 12, color: 'rgba(255,255,255,0.85)', lineHeight: 20 }}>
                is the verified fractional owner of{' '}
                <Text style={{ color: '#fff', fontWeight: '700' }}>18.000 sqm</Text> (0.429%) of
              </Text>
              <Text style={{ fontSize: 18, fontWeight: '700', marginTop: 4, color: '#fff' }}>
                Lekki Waterfront Residences
              </Text>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>
                Plot 14, Admiralty Way, Lekki Phase 1 · Lagos
              </Text>
            </View>
            <View style={{ marginTop: 24, flexDirection: 'row', gap: 16 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 9, letterSpacing: 1, color: 'rgba(255,255,255,0.55)' }}>ISSUED</Text>
                <Text style={{ fontFamily: 'Courier', fontSize: 13, marginTop: 4, color: '#fff' }}>14 Mar 2025</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 9, letterSpacing: 1, color: 'rgba(255,255,255,0.55)' }}>
                  CERTIFICATE ID
                </Text>
                <Text style={{ fontFamily: 'Courier', fontSize: 13, marginTop: 4, color: '#fff' }}>
                  BVST-LKW-39A82F
                </Text>
              </View>
            </View>
            <View
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTopWidth: 1,
                borderTopColor: 'rgba(255,255,255,0.2)',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <View>
                <Text style={{ fontFamily: 'Georgia', fontStyle: 'italic', fontSize: 16, color: '#fff' }}>
                  O. Adebayo
                </Text>
                <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>
                  BricVest Compliance Officer
                </Text>
              </View>
              <QrPlaceholder />
            </View>
          </LinearGradient>

          <View style={{ marginTop: 18, flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Btn variant="ghost" icon={<Download size={16} color={palette.p600} strokeWidth={1.7} />}>
                Download PDF
              </Btn>
            </View>
            <View style={{ flex: 1 }}>
              <Btn icon={<Share2 size={16} color="#fff" strokeWidth={1.7} />}>Share</Btn>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
