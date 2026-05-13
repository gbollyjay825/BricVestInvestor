import { useState } from 'react';
import { View, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowRight } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { ImgBox } from '@/components/ImgBox';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Btn } from '@/components/Btn';
import { colors, palette } from '@/theme/tokens';

const SLIDES = [
  {
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    title: 'Own premium\nreal estate.',
    body: 'Invest in vetted Lagos & Abuja properties from ₦5M. Earn passive income every six months.',
  },
  {
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
    title: 'Fractional ownership,\nfull rights.',
    body: 'Buy from 1 sqm. Your ownership is recorded as a legal share, not a mere token.',
  },
  {
    img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
    title: 'CBN-licensed\nescrow.',
    body: 'Your funds never touch the developer — released only on milestone & title verification.',
  },
];

export function OnboardingScreen() {
  const nav = useNavigation<any>();
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  return (
    <Screen>
      <View style={{ paddingHorizontal: 20 }}>
        <ImgBox src={s.img} h={420} r={28} />
        <View style={{ marginTop: 32 }}>
          <Eyebrow>{`0${i + 1} / 0${SLIDES.length}`}</Eyebrow>
          <Display size={36} weight="600" style={{ marginTop: 14 }}>
            {s.title}
          </Display>
          <Text style={{ marginTop: 16, fontSize: 16, lineHeight: 24, color: colors.ink50 }}>
            {s.body}
          </Text>
        </View>
      </View>
      <View style={{ position: 'absolute', bottom: 40, left: 20, right: 20, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <View style={{ flex: 1, flexDirection: 'row', gap: 6 }}>
          {SLIDES.map((_, idx) => (
            <View
              key={idx}
              style={{
                flex: idx === i ? 2 : 1,
                height: 4,
                borderRadius: 2,
                backgroundColor: idx === i ? palette.p500 : '#E5E5E5',
              }}
            />
          ))}
        </View>
        <Btn
          full={false}
          size="md"
          style={{ width: 56, paddingHorizontal: 0 }}
          icon={<ArrowRight size={20} color="#fff" />}
          onPress={() => {
            if (i < SLIDES.length - 1) setI(i + 1);
            else nav.replace('UserType');
          }}
        />
      </View>
    </Screen>
  );
}
