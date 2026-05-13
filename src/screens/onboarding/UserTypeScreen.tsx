import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Check, Globe, MapPin } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

const TYPES = [
  {
    id: 'local',
    label: 'Local Investor',
    sub: 'Based in Nigeria · NGN',
    perks: ['NGN pricing', 'Instant transfer', 'Bank Verification (BVN)'],
  },
  {
    id: 'diaspora',
    label: 'Diaspora Investor',
    sub: 'Based abroad · USD / GBP',
    perks: ['Multi-currency wallet', 'Stripe + Apple Pay', 'FX at 0.3% spread'],
  },
];

export function UserTypeScreen() {
  const nav = useNavigation<any>();
  const [sel, setSel] = useState('diaspora');
  return (
    <Screen>
      <PageHeader title="Choose profile" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 110 }}>
        <Display size={28} weight="600">
          Where do you{'\n'}invest from?
        </Display>
        <Text style={{ marginTop: 6, fontSize: 14, color: colors.ink50 }}>
          You can switch this later from settings.
        </Text>
        <View style={{ marginTop: 24, gap: 12 }}>
          {TYPES.map((t) => {
            const a = sel === t.id;
            const Icon = t.id === 'local' ? MapPin : Globe;
            return (
              <Pressable
                key={t.id}
                onPress={() => setSel(t.id)}
                style={{
                  padding: 18,
                  borderRadius: 22,
                  backgroundColor: a ? palette.p50 : '#fff',
                  borderWidth: 1.5,
                  borderColor: a ? palette.p500 : colors.hairline,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      backgroundColor: a ? palette.p500 : '#F3F3F2',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={20} color={a ? '#fff' : colors.ink50} strokeWidth={1.7} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontWeight: '600', fontSize: 16 }}>{t.label}</Text>
                    <Text style={{ fontSize: 13, color: colors.ink50 }}>{t.sub}</Text>
                  </View>
                  <View
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 999,
                      borderWidth: 1.5,
                      borderColor: a ? palette.p500 : '#D4D4D8',
                      backgroundColor: a ? palette.p500 : 'transparent',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {a ? <Check size={14} color="#fff" strokeWidth={3} /> : null}
                  </View>
                </View>
                <View style={{ marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {t.perks.map((p) => (
                    <View
                      key={p}
                      style={{
                        paddingVertical: 5,
                        paddingHorizontal: 10,
                        borderRadius: 999,
                        backgroundColor: a ? palette.p100 : '#F3F3F2',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 11,
                          fontWeight: '500',
                          color: a ? palette.p700 : colors.ink70,
                        }}
                      >
                        {p}
                      </Text>
                    </View>
                  ))}
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('Register')}>
          {`Continue as ${sel === 'local' ? 'Local' : 'Diaspora'}`}
        </Btn>
      </View>
    </Screen>
  );
}
