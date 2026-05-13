import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRightLeft, ChevronDown, Zap } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

export function FxConversionScreen() {
  return (
    <Screen>
      <PageHeader title="Convert" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 120 }}>
        <Eyebrow>You're converting</Eyebrow>
        <View
          style={{
            marginTop: 12,
            padding: 18,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <LinearGradient
                colors={['#10B981', '#34D399']}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#fff', fontWeight: '700' }}>$</Text>
              </LinearGradient>
              <View>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>USD wallet</Text>
                <Text style={{ fontSize: 11, color: colors.ink50 }}>Balance $18,420.00</Text>
              </View>
            </View>
            <ChevronDown size={16} color={colors.ink50} />
          </View>
          <Text style={{ marginTop: 16, fontSize: 40, fontWeight: '600', letterSpacing: -1 }}>$5,000.00</Text>
        </View>

        <View style={{ position: 'relative', height: 8 }}>
          <View
            style={{
              position: 'absolute',
              top: -22,
              left: '50%',
              marginLeft: -22,
              width: 44,
              height: 44,
              borderRadius: 999,
              backgroundColor: palette.p500,
              borderWidth: 4,
              borderColor: colors.bg,
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2,
            }}
          >
            <ArrowRightLeft size={18} color="#fff" strokeWidth={1.7} />
          </View>
        </View>

        <View
          style={{
            padding: 18,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <Eyebrow>To</Eyebrow>
          <View
            style={{
              marginTop: 8,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <LinearGradient
                colors={[palette.p700, palette.p500]}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: '#fff', fontWeight: '700' }}>₦</Text>
              </LinearGradient>
              <View>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>NGN wallet</Text>
                <Text style={{ fontSize: 11, color: colors.ink50 }}>Balance ₦41.25M</Text>
              </View>
            </View>
            <ChevronDown size={16} color={colors.ink50} />
          </View>
          <Text
            style={{
              marginTop: 16,
              fontSize: 40,
              fontWeight: '600',
              letterSpacing: -1,
              color: colors.success,
            }}
          >
            ₦7,462,500
          </Text>
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 16,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          {[
            ['Live rate', '1 USD = ₦1,492.50'],
            ['FX spread', '0.45%'],
            ['Settlement', 'Instant'],
          ].map((r, i) => (
            <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 }}>
              <Text style={{ color: colors.ink70, fontSize: 13 }}>{r[0]}</Text>
              <Text
                style={{
                  fontFamily: i < 2 ? 'Courier' : undefined,
                  fontWeight: '600',
                  fontSize: 13,
                }}
              >
                {r[1]}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Zap size={12} color={colors.ink50} strokeWidth={1.7} />
          <Text style={{ fontSize: 11, color: colors.ink50 }}>Rate refreshes every 60 seconds</Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn>Convert $5,000.00</Btn>
      </View>
    </Screen>
  );
}
