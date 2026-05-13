import { Pressable, View } from 'react-native';
import { useState } from 'react';
import { palette, shadow } from '@/theme/tokens';

type Props = {
  on?: boolean;
  onChange?: (v: boolean) => void;
};

export function Toggle({ on: controlled, onChange }: Props) {
  const [internal, setInternal] = useState(controlled ?? false);
  const on = controlled ?? internal;
  return (
    <Pressable
      onPress={() => {
        const next = !on;
        setInternal(next);
        onChange?.(next);
      }}
      style={{
        width: 44,
        height: 26,
        borderRadius: 999,
        backgroundColor: on ? palette.p500 : '#E5E5E5',
        padding: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
      }}
    >
      <View
        style={[
          {
            width: 22,
            height: 22,
            borderRadius: 999,
            backgroundColor: '#fff',
          },
          shadow.toggle,
        ]}
      />
    </Pressable>
  );
}
