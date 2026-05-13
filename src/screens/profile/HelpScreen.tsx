import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Card } from '@/components/Card';
import { Eyebrow } from '@/components/Eyebrow';
import { colors, palette } from '@/theme/tokens';

const CHANNELS = [
  {
    I: MessageCircle,
    c: palette.p600,
    bg: palette.p50,
    t: 'Live chat',
    s: 'Avg reply 2 min · Online now',
    dot: true,
  },
  { I: Mail, c: colors.success, bg: colors.successBg, t: 'Email', s: 'support@bricvest.com' },
  { I: Phone, c: '#3B82F6', bg: '#DBEAFE', t: 'WhatsApp', s: '+234 800 BRICVEST' },
];

const FAQ = [
  {
    q: 'How does fractional ownership work?',
    a: 'You buy a measured share of a property in sqm. You own that share legally and receive a proportional cut of rental income and capital gains.',
  },
  {
    q: 'Where are my funds held?',
    a: 'All investments enter a CBN-licensed escrow account managed by Paystack. Funds release to the developer only after BricVest confirms title and milestones.',
  },
  {
    q: 'How are returns paid?',
    a: 'Rental distributions are paid semi-annually (H1 and H2) into your BricVest wallet. You can withdraw to any verified bank account.',
  },
  {
    q: 'Can I sell my stake before maturity?',
    a: 'Secondary market trading launches in 2026. Currently, holdings are held until property completion or scheduled buy-back.',
  },
];

const LEGAL = ['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Investor Risk Statement'];

export function HelpScreen() {
  const [open, setOpen] = useState(0);
  return (
    <Screen>
      <PageHeader title="Help & support" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow style={{ marginBottom: 10 }}>Get in touch</Eyebrow>
        <View style={{ gap: 10 }}>
          {CHANNELS.map((c, i) => (
            <View
              key={i}
              style={{
                padding: 14,
                borderRadius: 16,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
            >
              <View
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: c.bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <c.I size={17} color={c.c} strokeWidth={1.7} />
                {c.dot ? (
                  <View
                    style={{
                      position: 'absolute',
                      top: -2,
                      right: -2,
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: colors.success,
                      borderWidth: 2,
                      borderColor: '#fff',
                    }}
                  />
                ) : null}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 14 }}>{c.t}</Text>
                <Text style={{ fontSize: 11, color: colors.ink50, marginTop: 2 }}>{c.s}</Text>
              </View>
              <ChevronRight size={14} color={colors.ink30} />
            </View>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Frequently asked</Eyebrow>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 16,
            borderWidth: 1,
            borderColor: colors.hairline,
            overflow: 'hidden',
          }}
        >
          {FAQ.map((f, i) => {
            const o = i === open;
            return (
              <Pressable
                key={i}
                onPress={() => setOpen(o ? -1 : i)}
                style={{
                  padding: 14,
                  borderBottomWidth: i < FAQ.length - 1 ? 1 : 0,
                  borderBottomColor: colors.hairline,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <LinearGradient
                    colors={[palette.p600, palette.p400]}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>{i + 1}</Text>
                  </LinearGradient>
                  <Text style={{ flex: 1, fontSize: 13, fontWeight: '600' }}>{f.q}</Text>
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 7,
                      backgroundColor: '#F3F3F2',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: [{ rotate: o ? '180deg' : '0deg' }],
                    }}
                  >
                    <ChevronDown size={12} color={colors.ink} />
                  </View>
                </View>
                {o ? (
                  <Text
                    style={{
                      marginTop: 10,
                      paddingLeft: 34,
                      fontSize: 12,
                      color: colors.ink70,
                      lineHeight: 19,
                    }}
                  >
                    {f.a}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Legal</Eyebrow>
        <Card>
          {LEGAL.map((t, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 11,
                borderBottomWidth: i < LEGAL.length - 1 ? 1 : 0,
                borderBottomColor: colors.hairline,
              }}
            >
              <Text style={{ fontSize: 13, fontWeight: '500' }}>{t}</Text>
              <ExternalLink size={13} color={colors.ink50} strokeWidth={1.7} />
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
