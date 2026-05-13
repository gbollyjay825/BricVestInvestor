import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { colors } from '@/theme/tokens';

type Props = {
  title?: string;
  right?: ReactNode;
  onBack?: boolean | (() => void);
  dark?: boolean;
};

export function PageHeader({ title, right, onBack = true, dark }: Props) {
  const nav = useNavigation();
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      {onBack ? (
        <Pressable
          onPress={() => {
            if (typeof onBack === 'function') onBack();
            else if (nav.canGoBack()) nav.goBack();
          }}
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: dark ? 'rgba(255,255,255,0.1)' : '#fff',
            borderWidth: dark ? 0 : 1,
            borderColor: colors.hairline,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ChevronLeft size={18} color={dark ? '#fff' : colors.ink} strokeWidth={2} />
        </Pressable>
      ) : (
        <View style={{ width: 38 }} />
      )}
      <Text
        style={{
          flex: 1,
          fontWeight: '700',
          fontSize: 17,
          letterSpacing: -0.3,
          color: dark ? '#fff' : colors.ink,
        }}
      >
        {title}
      </Text>
      {right}
    </View>
  );
}
