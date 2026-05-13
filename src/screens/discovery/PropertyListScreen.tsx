import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Filter } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { PropertyCard } from './PropertyCard';
import { PROPERTIES } from '@/data/properties';
import { colors } from '@/theme/tokens';

const CHIPS = [
  { l: 'Yield 12%+', a: true },
  { l: 'Residential', a: true },
  { l: 'Lagos' },
  { l: '< ₦50M min' },
  { l: '+ Add filter', plus: true },
];

export function PropertyListScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <PageHeader
        title="All properties"
        right={
          <View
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
            <Filter size={16} color={colors.ink} strokeWidth={1.7} />
          </View>
        }
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {CHIPS.map((c, i) => (
            <View
              key={i}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 999,
                backgroundColor: c.a ? colors.ink : c.plus ? '#F5F3FF' : '#fff',
                borderWidth: 1,
                borderColor: c.a ? colors.ink : c.plus ? '#DDD6FE' : colors.hairline,
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: '600', color: c.a ? '#fff' : c.plus ? '#6D28D9' : colors.ink70 }}>
                {c.a ? '✓ ' : ''}
                {c.l}
              </Text>
            </View>
          ))}
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Text style={{ fontSize: 12, color: colors.ink50 }}>{PROPERTIES.length} results</Text>
          <Text style={{ fontSize: 12, color: colors.ink70, fontWeight: '600' }}>Sort: Yield ↓</Text>
        </View>
        <View style={{ gap: 10 }}>
          {[...PROPERTIES]
            .sort((a, b) => b.yield - a.yield)
            .map((p) => (
              <PropertyCard
                key={p.id}
                p={p}
                onPress={() => nav.navigate('PropertyDetail', { id: p.id })}
              />
            ))}
        </View>
      </View>
    </Screen>
  );
}
