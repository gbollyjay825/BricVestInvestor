import { useState } from 'react';
import { View, Text, Pressable, ScrollView, ImageBackground } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Share2,
} from 'lucide-react-native';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Progress } from '@/components/Progress';
import { Spark } from '@/components/Spark';
import { Btn } from '@/components/Btn';
import { ImgBox } from '@/components/ImgBox';
import { PROPERTIES } from '@/data/properties';
import { fmt } from '@/data/format';
import { colors, palette } from '@/theme/tokens';

const MILESTONES = ['Land cleared', 'Foundation', 'Frame', 'Façade', 'Fit-out', 'Handover'];

export function PropertyDetailScreen() {
  const nav = useNavigation<any>();
  const route = useRoute<any>();
  const id = route.params?.id ?? PROPERTIES[0].id;
  const p = PROPERTIES.find((pr) => pr.id === id) ?? PROPERTIES[0];
  const fundedPct = (p.raisedNgn / p.targetNgn) * 100;
  const [year, setYear] = useState(3);
  const proj = 5_000_000 * Math.pow(1.27, year);
  const projPct = (Math.pow(1.27, year) * 100 - 100).toFixed(1);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <ImageBackground
          source={{ uri: p.img }}
          style={{ height: 340, width: '100%' }}
          resizeMode="cover"
        >
          <View
            style={{
              position: 'absolute',
              top: 56,
              left: 16,
              right: 16,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <Pressable
              onPress={() => nav.goBack()}
              style={{
                width: 40,
                height: 40,
                borderRadius: 999,
                backgroundColor: 'rgba(255,255,255,0.95)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={18} color={colors.ink} strokeWidth={2} />
            </Pressable>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[Share2, Bookmark].map((I, i) => (
                <View
                  key={i}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 999,
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <I size={18} color={colors.ink} strokeWidth={1.7} />
                </View>
              ))}
            </View>
          </View>
          <View
            style={{
              position: 'absolute',
              bottom: 14,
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
                  width: i === 0 ? 20 : 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: i === 0 ? '#fff' : 'rgba(255,255,255,0.5)',
                }}
              />
            ))}
          </View>
        </ImageBackground>

        <View
          style={{
            marginTop: -32,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            backgroundColor: colors.bg,
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: 24,
          }}
        >
          <View style={{ flexDirection: 'row', gap: 6, marginBottom: 12 }}>
            <Pill tone="success">● Funding</Pill>
            <Pill tone="neutral">{p.type}</Pill>
          </View>
          <Display size={26} weight="600" style={{ letterSpacing: -0.8 }}>
            {p.title}
          </Display>
          <View
            style={{
              marginTop: 6,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <MapPin size={14} color={colors.ink50} strokeWidth={1.7} />
            <Text style={{ fontSize: 14, color: colors.ink50 }}>{p.location}</Text>
          </View>

          <View
            style={{
              marginTop: 18,
              padding: 16,
              borderRadius: 20,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: colors.hairline,
              flexDirection: 'row',
            }}
          >
            {[
              { l: 'Annual yield', v: `${p.yield}%`, c: colors.success },
              { l: 'Min invest', v: '₦5M' },
              { l: 'Available', v: `${p.availableSqm} sqm` },
            ].map((s, i) => (
              <View
                key={i}
                style={{
                  flex: 1,
                  borderRightWidth: i < 2 ? 1 : 0,
                  borderRightColor: colors.hairline,
                  paddingHorizontal: 8,
                }}
              >
                <Eyebrow style={{ fontSize: 9 }}>{s.l}</Eyebrow>
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: '700',
                    color: s.c ?? colors.ink,
                    marginTop: 4,
                    letterSpacing: -0.5,
                  }}
                >
                  {s.v}
                </Text>
              </View>
            ))}
          </View>

          <View
            style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 20,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: colors.hairline,
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Eyebrow>Funding progress</Eyebrow>
              <Text style={{ fontSize: 17, fontWeight: '700', color: palette.p600 }}>
                {Math.round(fundedPct)}%
              </Text>
            </View>
            <View style={{ marginTop: 8 }}>
              <Progress value={fundedPct} />
            </View>
            <View
              style={{
                marginTop: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ fontSize: 12, color: colors.ink70 }}>
                <Text style={{ fontWeight: '700' }}>{fmt.ngnShort(p.raisedNgn)}</Text> raised
              </Text>
              <Text style={{ fontSize: 12, color: colors.ink50 }}>of {fmt.ngnShort(p.targetNgn)}</Text>
              <Text style={{ fontSize: 12, color: colors.ink50 }}>{p.investors} investors</Text>
            </View>
          </View>

          <View
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 20,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: colors.hairline,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: palette.p100,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: palette.p700, fontWeight: '700' }}>
                {p.developer.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600', fontSize: 15 }}>{p.developer.name}</Text>
              <View style={{ marginTop: 2, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Pill tone="brand" size="xs">✓ Verified</Pill>
                <Text style={{ fontSize: 12, color: colors.ink50 }}>
                  · ★ {p.developer.rating} · {p.developer.completed} projects
                </Text>
              </View>
            </View>
            <ChevronRight size={16} color={colors.ink50} />
          </View>

          <View style={{ marginTop: 22 }}>
            <Eyebrow style={{ marginBottom: 8 }}>About</Eyebrow>
            <Text style={{ fontSize: 14, color: colors.ink70, lineHeight: 22 }}>{p.desc}</Text>
          </View>

          <View style={{ marginTop: 22 }}>
            <Eyebrow style={{ marginBottom: 8 }}>Location</Eyebrow>
            <ImgBox
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=70"
              h={140}
              r={16}
            >
              <View
                style={{
                  position: 'absolute',
                  top: '40%',
                  left: '45%',
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  backgroundColor: palette.p500,
                  borderWidth: 3,
                  borderColor: '#fff',
                }}
              />
              <View
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  right: 12,
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  paddingVertical: 8,
                  paddingHorizontal: 12,
                  borderRadius: 12,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600' }}>
                  📍 Lekki Phase 1, Lagos — 14 min from VI
                </Text>
              </View>
            </ImgBox>
          </View>

          <View style={{ marginTop: 22 }}>
            <Eyebrow style={{ marginBottom: 8 }}>Projected returns</Eyebrow>
            <View
              style={{
                padding: 16,
                borderRadius: 20,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  gap: 6,
                  padding: 4,
                  backgroundColor: '#F3F3F2',
                  borderRadius: 12,
                }}
              >
                {[1, 3, 5].map((y) => (
                  <Pressable
                    key={y}
                    onPress={() => setYear(y)}
                    style={{
                      flex: 1,
                      paddingVertical: 8,
                      alignItems: 'center',
                      backgroundColor: year === y ? '#fff' : 'transparent',
                      borderRadius: 9,
                    }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '600', color: year === y ? colors.ink : colors.ink50 }}>
                      {y} yr
                    </Text>
                  </Pressable>
                ))}
              </View>
              <View
                style={{
                  marginTop: 14,
                  flexDirection: 'row',
                  alignItems: 'baseline',
                  gap: 6,
                }}
              >
                <Display
                  size={32}
                  weight="600"
                  serif
                  italic
                  style={{ color: colors.ink, letterSpacing: -0.5 }}
                >
                  {fmt.ngnShort(proj)}
                </Display>
                <Pill tone="success">+{projPct}%</Pill>
              </View>
              <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 4 }}>
                Projected value of a ₦5M stake in {year} year{year > 1 ? 's' : ''}
              </Text>
              <View style={{ marginTop: 14 }}>
                <Spark
                  data={Array.from({ length: year * 4 + 1 }, (_, i) => 5 * Math.pow(1.27, i / 4))}
                  w={300}
                  h={80}
                  color={palette.p500}
                  fill={palette.p500}
                />
              </View>
            </View>
          </View>

          <View style={{ marginTop: 22 }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 8,
              }}
            >
              <Eyebrow>Construction</Eyebrow>
              <Pressable onPress={() => nav.navigate('ConstructionTracker')}>
                <Text style={{ fontSize: 12, color: palette.p600, fontWeight: '600' }}>Track →</Text>
              </Pressable>
            </View>
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {MILESTONES.map((m, i) => (
                <View key={i} style={{ flex: 1 }}>
                  <View
                    style={{
                      height: 6,
                      borderRadius: 99,
                      backgroundColor:
                        i < 2 ? colors.success : i === 2 ? palette.p500 : '#E5E5E5',
                    }}
                  />
                  <Text style={{ fontSize: 9, color: colors.ink50, marginTop: 6, letterSpacing: 0.2 }}>
                    {m}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingHorizontal: 20,
          paddingTop: 14,
          paddingBottom: 24,
          backgroundColor: 'rgba(255,255,255,0.95)',
          borderTopWidth: 1,
          borderTopColor: colors.hairline,
          flexDirection: 'row',
          gap: 10,
          alignItems: 'center',
        }}
      >
        <View>
          <Eyebrow>Price/sqm</Eyebrow>
          <Text style={{ fontSize: 18, fontWeight: '700', letterSpacing: -0.4 }}>
            {fmt.ngnShort(p.pricePerSqm)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Btn
            iconRight={<ArrowRight size={18} color="#fff" />}
            onPress={() => nav.navigate('InvestStack', { screen: 'InvestSelect', params: { id: p.id } })}
          >
            Invest now
          </Btn>
        </View>
      </View>
    </View>
  );
}
