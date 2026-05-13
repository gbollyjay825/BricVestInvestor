import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Bookmark, ChevronLeft, Search, X, ArrowUp } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { Eyebrow } from '@/components/Eyebrow';
import { PropertyCard } from './PropertyCard';
import { PROPERTIES } from '@/data/properties';
import { colors, palette } from '@/theme/tokens';

const SUGGESTIONS = [
  'Lekki Phase 1',
  'Lekki Waterfront Residences',
  'Lekki Penthouses',
  'Lekki commercial',
];

const RECENT = ['Ikoyi Tower 88', 'Maitama Diplomatic Court'];

export function PropertySearchScreen() {
  const nav = useNavigation<any>();
  return (
    <Screen>
      <View style={{ paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Pressable
          onPress={() => nav.goBack()}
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
          <ChevronLeft size={18} color={colors.ink} strokeWidth={2} />
        </Pressable>
        <View
          style={{
            flex: 1,
            height: 44,
            borderRadius: 14,
            backgroundColor: '#fff',
            borderWidth: 1.5,
            borderColor: palette.p500,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingHorizontal: 14,
          }}
        >
          <Search size={18} color={palette.p500} strokeWidth={1.7} />
          <Text style={{ flex: 1, fontSize: 14, color: colors.ink }}>Lekki</Text>
          <X size={16} color={colors.ink50} strokeWidth={1.7} />
        </View>
      </View>
      <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
        <Eyebrow style={{ marginBottom: 10 }}>Suggestions</Eyebrow>
        {SUGGESTIONS.map((s, i) => (
          <View
            key={i}
            style={{
              paddingVertical: 14,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              borderBottomWidth: i < SUGGESTIONS.length - 1 ? 1 : 0,
              borderBottomColor: colors.hairline,
            }}
          >
            <Search size={16} color={colors.ink50} strokeWidth={1.7} />
            <Text style={{ flex: 1, fontSize: 14 }}>{s}</Text>
            <ArrowUp size={14} color={colors.ink30} strokeWidth={1.5} />
          </View>
        ))}

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Top match</Eyebrow>
        <PropertyCard p={PROPERTIES[0]} onPress={() => nav.navigate('PropertyDetail', { id: PROPERTIES[0].id })} />

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Recent</Eyebrow>
        {RECENT.map((s, i) => (
          <View key={i} style={{ paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Bookmark size={14} color={colors.ink30} strokeWidth={1.7} />
            <Text style={{ color: colors.ink70, fontSize: 14 }}>{s}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
