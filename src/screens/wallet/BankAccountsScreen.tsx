import { View, Text } from 'react-native';
import { Check, Plus } from 'lucide-react-native';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/PageHeader';
import { Pill } from '@/components/Pill';
import { colors, palette } from '@/theme/tokens';

const ACCOUNTS = [
  {
    bank: 'GTBank',
    code: '058',
    mask: '••••4218',
    name: 'Chidi Okonkwo',
    cur: 'NGN',
    def: true,
    brandColor: '#E97917',
  },
  {
    bank: 'Access Bank',
    code: '044',
    mask: '••••0192',
    name: 'Chidi Okonkwo',
    cur: 'NGN',
    brandColor: '#003C7E',
  },
  {
    bank: 'Wise (GBP)',
    code: 'TW',
    mask: 'GB29 ••03 ••87',
    name: 'Chidi Okonkwo',
    cur: 'GBP',
    brandColor: '#163300',
  },
];

export function BankAccountsScreen() {
  return (
    <Screen>
      <PageHeader title="Bank accounts" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 90 }}>
        <View style={{ gap: 12 }}>
          {ACCOUNTS.map((a, i) => (
            <View
              key={i}
              style={{
                padding: 16,
                borderRadius: 20,
                backgroundColor: '#fff',
                borderWidth: 1,
                borderColor: colors.hairline,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <View
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      backgroundColor: a.brandColor,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>
                      {a.bank.slice(0, 2).toUpperCase()}
                    </Text>
                  </View>
                  <View>
                    <Text style={{ fontWeight: '600', fontSize: 14 }}>{a.bank}</Text>
                    <Text style={{ fontFamily: 'Courier', fontSize: 12, color: colors.ink50, marginTop: 2 }}>
                      {a.mask}
                    </Text>
                  </View>
                </View>
                {a.def ? <Pill tone="brand" size="xs">Default</Pill> : null}
              </View>
              <View
                style={{
                  marginTop: 12,
                  paddingTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: colors.hairline,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text style={{ fontSize: 12, color: colors.ink50 }}>{a.name}</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Check size={12} color={colors.success} strokeWidth={3} />
                  <Text style={{ color: colors.success, fontSize: 11, fontWeight: '600' }}>Verified</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View
          style={{
            marginTop: 16,
            padding: 16,
            borderRadius: 18,
            backgroundColor: '#fff',
            borderWidth: 1.5,
            borderColor: colors.ink15,
            borderStyle: 'dashed',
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
              backgroundColor: palette.p50,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Plus size={18} color={palette.p600} strokeWidth={1.7} />
          </View>
          <View>
            <Text style={{ fontWeight: '600', fontSize: 14 }}>Add bank account</Text>
            <Text style={{ fontSize: 12, color: colors.ink50, marginTop: 2 }}>Verified via name enquiry</Text>
          </View>
        </View>
      </View>
    </Screen>
  );
}
