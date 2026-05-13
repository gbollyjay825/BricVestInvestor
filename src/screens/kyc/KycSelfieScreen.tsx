import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight, Check } from 'lucide-react-native';
import Svg, { Defs, Ellipse, Mask, Rect } from 'react-native-svg';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Pill } from '@/components/Pill';
import { Eyebrow } from '@/components/Eyebrow';
import { palette } from '@/theme/tokens';

export function KycSelfieScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen bg="#0B0B12" edges={['top', 'bottom']}>
      <PageHeader
        title="Selfie"
        dark
        right={<Eyebrow color="rgba(255,255,255,0.5)">Step 3 / 4</Eyebrow>}
      />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
        <Display size={28} weight="600" color="#fff">
          Quick face check
        </Display>
        <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 8 }}>
          Centre your face. Blink slowly when prompted.
        </Text>
        <View
          style={{
            marginTop: 28,
            aspectRatio: 3 / 4,
            borderRadius: 28,
            backgroundColor: '#0B0B12',
            position: 'relative',
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.1)',
          }}
        >
          <Svg width="100%" height="100%" viewBox="0 0 300 400">
            <Defs>
              <Mask id="m1">
                <Rect width={300} height={400} fill="white" />
                <Ellipse cx={150} cy={180} rx={100} ry={130} fill="black" />
              </Mask>
            </Defs>
            <Rect width={300} height={400} fill="rgba(0,0,0,0.45)" mask="url(#m1)" />
            <Ellipse
              cx={150}
              cy={180}
              rx={100}
              ry={130}
              stroke={palette.accent}
              strokeWidth={2.5}
              strokeDasharray="8 8"
              fill="none"
            />
          </Svg>
          <View
            style={{
              position: 'absolute',
              bottom: 20,
              left: 0,
              right: 0,
              alignItems: 'center',
            }}
          >
            <Pill tone="brandSolid">Hold still · scanning</Pill>
          </View>
        </View>
        <View style={{ marginTop: 22, gap: 10 }}>
          {['Face centred', 'Good lighting', 'Eyes open'].map((s) => (
            <View key={s} style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
              <Check size={16} color="#10B981" strokeWidth={2} />
              <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>{s}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('KycAddress')} iconRight={<ArrowRight size={20} color="#fff" />}>
          Continue
        </Btn>
      </View>
    </Screen>
  );
}
