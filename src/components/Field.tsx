import { ReactNode, useState } from 'react';
import { Text, TextInput, View, KeyboardTypeOptions } from 'react-native';
import { colors } from '@/theme/tokens';

type Props = {
  label?: string;
  value?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'number';
  err?: string;
  right?: ReactNode;
  prefix?: string;
  onChangeText?: (v: string) => void;
};

const keyboardMap: Record<NonNullable<Props['type']>, KeyboardTypeOptions> = {
  text: 'default',
  email: 'email-address',
  password: 'default',
  tel: 'phone-pad',
  number: 'numeric',
};

export function Field({
  label,
  value,
  placeholder,
  type = 'text',
  err,
  right,
  prefix,
  onChangeText,
}: Props) {
  const [internal, setInternal] = useState(value ?? '');
  return (
    <View>
      {label ? (
        <Text style={{ fontSize: 12, fontWeight: '600', color: colors.ink70, marginBottom: 6 }}>
          {label}
        </Text>
      ) : null}
      <View
        style={{
          height: 52,
          borderRadius: 14,
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: err ? colors.error : colors.hairline,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 14,
          gap: 6,
        }}
      >
        {prefix ? <Text style={{ color: colors.ink50, fontSize: 15 }}>{prefix}</Text> : null}
        <TextInput
          value={value ?? internal}
          onChangeText={(t) => {
            setInternal(t);
            onChangeText?.(t);
          }}
          placeholder={placeholder}
          placeholderTextColor={colors.ink30}
          keyboardType={keyboardMap[type]}
          secureTextEntry={type === 'password'}
          autoCapitalize={type === 'email' ? 'none' : 'sentences'}
          style={{ flex: 1, fontSize: 15, color: colors.ink }}
        />
        {right}
      </View>
      {err ? (
        <Text style={{ fontSize: 11, color: colors.error, marginTop: 4 }}>{err}</Text>
      ) : null}
    </View>
  );
}
