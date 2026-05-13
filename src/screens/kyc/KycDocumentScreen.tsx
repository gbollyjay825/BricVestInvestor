import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight, Camera, Check } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Btn } from '@/components/Btn';
import { Eyebrow } from '@/components/Eyebrow';
import { Stepper } from '@/components/Stepper';
import { colors, palette } from '@/theme/tokens';

const DOCS = [
  { id: 'national_id', label: 'National ID Card', code: 'NIN' },
  { id: 'passport', label: 'International Passport', code: 'PP' },
  { id: 'drivers_license', label: "Driver's Licence", code: 'DL' },
  { id: 'voters_card', label: "Voter's Card", code: 'PVC' },
];

export function KycDocumentScreen() {
  const nav = useNavigation<any>();
  const [sel, setSel] = useState('national_id');
  return (
    <Screen>
      <PageHeader title="Identity" right={<Eyebrow>Step 2 / 4</Eyebrow>} />
      <Stepper current={2} total={4} />
      <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 }}>
        <Display size={28} weight="600">
          Choose your ID
        </Display>
        <Eyebrow style={{ marginTop: 20, marginBottom: 10 }}>Document type</Eyebrow>
        <View style={{ gap: 8 }}>
          {DOCS.map((d) => {
            const a = d.id === sel;
            return (
              <Pressable
                key={d.id}
                onPress={() => setSel(d.id)}
                style={{
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: '#fff',
                  borderWidth: 1.5,
                  borderColor: a ? palette.p500 : colors.hairline,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 32,
                    borderRadius: 6,
                    backgroundColor: a ? palette.p500 : '#F3F3F2',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: a ? '#fff' : colors.ink70, fontFamily: 'Courier', fontSize: 11, fontWeight: '600' }}>
                    {d.code}
                  </Text>
                </View>
                <Text style={{ flex: 1, fontWeight: '600', fontSize: 15 }}>{d.label}</Text>
                {a ? <Check size={18} color={palette.p500} strokeWidth={2.5} /> : null}
              </Pressable>
            );
          })}
        </View>
        <Eyebrow style={{ marginTop: 24, marginBottom: 10 }}>Upload</Eyebrow>
        <View
          style={{
            padding: 20,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1.5,
            borderColor: colors.ink15,
            borderStyle: 'dashed',
            alignItems: 'center',
          }}
        >
          <Camera size={32} color={palette.p500} strokeWidth={1.7} />
          <Text style={{ marginTop: 10, fontWeight: '600', fontSize: 15 }}>Take a photo</Text>
          <Text style={{ fontSize: 12, color: colors.ink50 }}>Or upload from library · max 5MB</Text>
          <View style={{ marginTop: 14, flexDirection: 'row', gap: 8 }}>
            <Btn variant="secondary" size="sm" full={false}>
              Camera
            </Btn>
            <Btn variant="secondary" size="sm" full={false}>
              Library
            </Btn>
          </View>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 24, left: 20, right: 20 }}>
        <Btn onPress={() => nav.navigate('KycSelfie')} iconRight={<ArrowRight size={20} color="#fff" />}>
          Continue
        </Btn>
      </View>
    </Screen>
  );
}
