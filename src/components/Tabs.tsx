import { Pressable, ScrollView, Text, View, ViewStyle } from 'react-native';
import { colors } from '@/theme/tokens';

type Item = { id: string; label: string };

type Props = {
  items: Item[];
  value: string;
  onChange: (id: string) => void;
  style?: ViewStyle;
  scroll?: boolean;
};

export function Tabs({ items, value, onChange, style, scroll }: Props) {
  const content = items.map((it) => {
    const on = it.id === value;
    return (
      <Pressable
        key={it.id}
        onPress={() => onChange(it.id)}
        style={{
          flex: scroll ? 0 : 1,
          paddingHorizontal: scroll ? 14 : 6,
          paddingVertical: 8,
          borderRadius: 9,
          alignItems: 'center',
          backgroundColor: on ? '#fff' : 'transparent',
          ...(on ? { shadowColor: '#000', shadowOpacity: 0.06, shadowOffset: { width: 0, height: 1 }, shadowRadius: 2, elevation: 1 } : {}),
        }}
      >
        <Text style={{ fontSize: 13, fontWeight: '600', color: on ? colors.ink : colors.ink50 }}>
          {it.label}
        </Text>
      </Pressable>
    );
  });
  if (scroll) {
    return (
      <View style={[{ backgroundColor: '#F3F1ED', borderRadius: 12, padding: 4 }, style]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 4 }}>
          {content}
        </ScrollView>
      </View>
    );
  }
  return (
    <View
      style={[
        { flexDirection: 'row', gap: 4, padding: 4, backgroundColor: '#F3F1ED', borderRadius: 12 },
        style,
      ]}
    >
      {content}
    </View>
  );
}
