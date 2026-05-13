import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ChevronRight,
  X,
  Sparkles,
  FileText,
  BarChart3,
  Gift,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { Card } from '@/components/Card';
import { ImgBox } from '@/components/ImgBox';
import { PROPERTIES } from '@/data/properties';
import { colors, palette } from '@/theme/tokens';

const NEXT = [
  { I: FileText, t: 'Ownership certificate', s: 'Ready within 24 hours' },
  { I: BarChart3, t: 'Track in your portfolio', s: 'Live value & milestones' },
  { I: Gift, t: 'First distribution', s: 'Expected H1 2026 · ~₦1.9M' },
];

export function InvestSuccessScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen edges={['top']}>
      <View
        style={{
          paddingHorizontal: 16,
          paddingTop: 8,
          flexDirection: 'row',
          justifyContent: 'flex-end',
        }}
      >
        <Pressable
          onPress={() => nav.getParent()?.goBack()}
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} color={colors.ink} strokeWidth={1.7} />
        </Pressable>
      </View>
      <View style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 130 }}>
        <View style={{ alignItems: 'center' }}>
          <LinearGradient
            colors={['#FCD34D', '#F59E0B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              alignItems: 'center',
              justifyContent: 'center',
              transform: [{ rotate: '-6deg' }],
            }}
          >
            <Sparkles size={48} color="#fff" fill="#fff" strokeWidth={1.7} />
          </LinearGradient>
          <Display size={32} weight="600" style={{ marginTop: 24, textAlign: 'center' }}>
            You own a piece of{'\n'}Lekki Waterfront.
          </Display>
          <Text style={{ marginTop: 10, fontSize: 14, color: colors.ink50 }}>
            Your certificate is being prepared.
          </Text>
        </View>

        <Card style={{ marginTop: 24 }}>
          <ImgBox src={PROPERTIES[0].img} h={110} r={14} />
          <View style={{ marginTop: 14, flexDirection: 'row', gap: 14 }}>
            <View style={{ flex: 1 }}>
              <Eyebrow>Owned</Eyebrow>
              <Text style={{ fontSize: 20, fontWeight: '700' }}>18 sqm</Text>
              <Text style={{ fontSize: 11, color: colors.ink50 }}>0.429%</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Eyebrow>Invested</Eyebrow>
              <Text style={{ fontSize: 20, fontWeight: '700' }}>₦26.6M</Text>
              <Text style={{ fontSize: 11, color: colors.ink50 }}>BVST-LKW-39A82F</Text>
            </View>
          </View>
        </Card>

        <View style={{ marginTop: 22 }}>
          <Eyebrow style={{ marginBottom: 10 }}>What's next</Eyebrow>
          {NEXT.map((s, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                gap: 12,
                alignItems: 'center',
                paddingVertical: 10,
                borderBottomWidth: i < NEXT.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: palette.p50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <s.I size={16} color={palette.p600} strokeWidth={1.7} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{s.t}</Text>
                <Text style={{ fontSize: 12, color: colors.ink50 }}>{s.s}</Text>
              </View>
              <ChevronRight size={14} color={colors.ink50} />
            </View>
          ))}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20, gap: 8 }}>
        <Btn
          onPress={() => {
            nav.getParent()?.goBack();
            nav.getParent()?.navigate('Main', {
              screen: 'PortfolioTab',
              params: { screen: 'OwnershipCert' },
            });
          }}
        >
          View certificate
        </Btn>
        <Btn variant="ghost" onPress={() => nav.getParent()?.goBack()}>
          Explore more properties
        </Btn>
      </View>
    </Screen>
  );
}
