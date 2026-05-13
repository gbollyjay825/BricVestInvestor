import { View, Text } from 'react-native';
import { Check } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Display } from '@/components/Display';
import { Eyebrow } from '@/components/Eyebrow';
import { Pill } from '@/components/Pill';
import { Progress } from '@/components/Progress';
import { ImgBox } from '@/components/ImgBox';
import { colors, palette } from '@/theme/tokens';

const MILESTONES = [
  {
    t: 'Land cleared & surveyed',
    d: 'NIESV report filed',
    date: '12 Mar 2025',
    done: true,
    verified: true,
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=70',
  },
  {
    t: 'Foundation works',
    d: 'Piling completed to bedrock, raft slab cast',
    date: '08 Aug 2025',
    done: true,
    verified: true,
    img: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=600&q=70',
  },
  { t: 'Structural frame', d: 'Floors 1–8 cast in-situ', date: 'In progress · 60%', done: false, current: true },
  { t: 'Façade & glazing', d: 'Curtain wall installation', date: 'Q2 2026', done: false },
  { t: 'Interior fit-out', d: 'MEP, finishes, FF&E', date: 'Q4 2026', done: false },
  { t: 'Handover to investors', d: 'Title transfer, occupancy', date: 'Q3 2027', done: false },
];

export function ConstructionTrackerScreen() {
  return (
    <Screen>
      <PageHeader title="Construction" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Display size={26} weight="600">
          Lekki Waterfront
        </Display>
        <Text style={{ marginTop: 4, fontSize: 13, color: colors.ink50 }}>
          Updated 4 days ago by Aldgate Congress
        </Text>

        <View
          style={{
            marginTop: 18,
            padding: 16,
            borderRadius: 20,
            backgroundColor: '#fff',
            borderWidth: 1,
            borderColor: colors.hairline,
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Eyebrow>Overall progress</Eyebrow>
            <Text style={{ fontSize: 22, fontWeight: '700', color: palette.p600 }}>42%</Text>
          </View>
          <View style={{ marginTop: 10 }}>
            <Progress value={42} h={8} />
          </View>
          <Text style={{ marginTop: 10, fontSize: 12, color: colors.ink50 }}>
            On schedule for Q3 2027 handover
          </Text>
        </View>

        <Eyebrow style={{ marginTop: 24, marginBottom: 14 }}>Milestones</Eyebrow>
        <View style={{ paddingLeft: 28 }}>
          <View
            style={{
              position: 'absolute',
              left: 11,
              top: 8,
              bottom: 8,
              width: 2,
              backgroundColor: colors.hairline,
            }}
          />
          {MILESTONES.map((m, i) => (
            <View key={i} style={{ position: 'relative', paddingBottom: 18 }}>
              <View
                style={{
                  position: 'absolute',
                  left: -22,
                  top: 4,
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: m.done ? colors.success : m.current ? palette.p500 : '#fff',
                  borderWidth: 2,
                  borderColor: m.done ? colors.success : m.current ? palette.p500 : colors.ink15,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {m.done ? (
                  <Check size={14} color="#fff" strokeWidth={3} />
                ) : m.current ? (
                  <View style={{ width: 6, height: 6, borderRadius: 999, backgroundColor: '#fff' }} />
                ) : null}
              </View>
              <View
                style={{
                  padding: 14,
                  borderRadius: 16,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: colors.hairline,
                  opacity: m.done ? 1 : m.current ? 1 : 0.62,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ flex: 1, fontWeight: '600', fontSize: 14 }}>{m.t}</Text>
                  {m.verified ? <Pill tone="brand" size="xs">✓ BricVest</Pill> : null}
                </View>
                <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 4 }}>{m.d}</Text>
                <Text
                  style={{
                    fontSize: 11,
                    color: m.current ? palette.p600 : colors.ink50,
                    marginTop: 4,
                    fontFamily: 'Courier',
                    letterSpacing: 0.3,
                  }}
                >
                  {m.date}
                </Text>
                {m.img ? <ImgBox src={m.img} h={110} r={10} style={{ marginTop: 10 }} /> : null}
              </View>
            </View>
          ))}
        </View>
      </View>
    </Screen>
  );
}
