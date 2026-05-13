import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowUp, Bell, Filter, Search } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Avatar } from '@/components/Avatar';
import { Pill } from '@/components/Pill';
import { PropertyCard } from './PropertyCard';
import { colors, palette } from '@/theme/tokens';
import { PROPERTIES, PORTFOLIO_SUMMARY } from '@/data/properties';
import { fmt } from '@/data/format';

const CATS = ['All', 'Residential', 'Commercial', 'Mixed Use', 'Land'];

export function HomeScreen() {
  const nav = useNavigation<any>();
  const [cat, setCat] = useState('All');
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              paddingTop: 4,
              paddingBottom: 16,
            }}
          >
            <Avatar name="Chidi Okonkwo" size={42} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, color: colors.ink50 }}>Good morning,</Text>
              <Text style={{ fontWeight: '700', fontSize: 16, letterSpacing: -0.3 }}>Chidi</Text>
            </View>
            <Pressable
              onPress={() => nav.navigate('Notifications')}
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Bell size={18} color={colors.ink} strokeWidth={1.7} />
              <View
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: palette.accent,
                  borderWidth: 1.5,
                  borderColor: '#fff',
                }}
              />
            </Pressable>
          </View>

          <Pressable onPress={() => nav.navigate('Portfolio')}>
            <LinearGradient
              colors={[palette.p800, palette.p600, palette.p500]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                padding: 18,
                borderRadius: 22,
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <View
                style={{
                  position: 'absolute',
                  top: -40,
                  right: -40,
                  width: 180,
                  height: 180,
                  borderRadius: 999,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                }}
              />
              <Eyebrow color="rgba(255,255,255,0.6)">Portfolio value</Eyebrow>
              <Display size={38} weight="600" color="#fff" style={{ marginTop: 6 }}>
                {fmt.ngn(PORTFOLIO_SUMMARY.current)}
              </Display>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 6,
                }}
              >
                <Pill tone="brandSolid" size="xs">
                  ↑ +15.4%
                </Pill>
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                  {fmt.ngn(PORTFOLIO_SUMMARY.totalReturn)} earned
                </Text>
              </View>
              <View
                style={{
                  marginTop: 16,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 14,
                  borderTopWidth: 1,
                  borderTopColor: 'rgba(255,255,255,0.15)',
                }}
              >
                <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>
                  3 active · 1 distribution pending
                </Text>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#fff' }}>View →</Text>
              </View>
            </LinearGradient>
          </Pressable>

          <Pressable
            onPress={() => nav.navigate('PropertySearch')}
            style={{
              marginTop: 18,
              height: 50,
              borderRadius: 16,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: colors.hairline,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingHorizontal: 14,
            }}
          >
            <Search size={18} color={colors.ink50} strokeWidth={1.7} />
            <Text style={{ flex: 1, fontSize: 14, color: colors.ink50 }}>
              Search Lagos, Ikoyi, Maitama…
            </Text>
            <View
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                backgroundColor: palette.p50,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Filter size={14} color={palette.p600} strokeWidth={2} />
            </View>
          </Pressable>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingBottom: 2 }}
            style={{ marginTop: 18, marginHorizontal: -20, paddingHorizontal: 20 }}
          >
            {CATS.map((c) => {
              const a = c === cat;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCat(c)}
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 14,
                    borderRadius: 999,
                    backgroundColor: a ? colors.ink : '#fff',
                    borderWidth: 1,
                    borderColor: a ? colors.ink : colors.hairline,
                  }}
                >
                  <Text style={{ fontSize: 13, fontWeight: '600', color: a ? '#fff' : colors.ink70 }}>
                    {c}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View
            style={{
              marginTop: 22,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 12,
            }}
          >
            <Display size={20} weight="600">
              Featured
            </Display>
            <Text style={{ fontSize: 12, color: palette.p600, fontWeight: '600' }}>See all</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 12, paddingHorizontal: 20, paddingBottom: 8 }}
        >
          {PROPERTIES.slice(0, 3).map((p) => (
            <PropertyCard
              key={p.id}
              p={p}
              variant="featured"
              onPress={() => nav.navigate('PropertyDetail', { id: p.id })}
            />
          ))}
        </ScrollView>

        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 12,
            }}
          >
            <Display size={20} weight="600">
              All properties
            </Display>
            <Text style={{ fontSize: 12, color: colors.ink50 }}>{PROPERTIES.length} listings</Text>
          </View>
          <View style={{ gap: 10 }}>
            {PROPERTIES.map((p) => (
              <PropertyCard
                key={p.id}
                p={p}
                onPress={() => nav.navigate('PropertyDetail', { id: p.id })}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
