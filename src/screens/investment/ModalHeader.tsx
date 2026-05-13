import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { X } from 'lucide-react-native';
import { colors, palette } from '@/theme/tokens';

type Props = {
  title: string;
  step: number;
  total: number;
};

export function ModalHeader({ title, step, total }: Props) {
  const nav = useNavigation<any>();
  return (
    <View style={{ paddingTop: 8, paddingBottom: 4 }}>
      <View
        style={{
          paddingHorizontal: 16,
          paddingBottom: 12,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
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
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={{ fontWeight: '600', fontSize: 14 }}>{title}</Text>
          <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>
            Step {step} of {total}
          </Text>
        </View>
        <View style={{ width: 38 }} />
      </View>
      <View style={{ paddingHorizontal: 16, flexDirection: 'row', gap: 4 }}>
        {Array.from({ length: total }).map((_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 3,
              borderRadius: 2,
              backgroundColor: i < step ? palette.p500 : '#E5E5E5',
            }}
          />
        ))}
      </View>
    </View>
  );
}
