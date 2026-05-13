import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WalletScreen } from '@/screens/wallet/WalletScreen';
import { TopUpScreen } from '@/screens/wallet/TopUpScreen';
import { TransactionHistoryScreen } from '@/screens/wallet/TransactionHistoryScreen';
import { FxConversionScreen } from '@/screens/wallet/FxConversionScreen';
import { BankAccountsScreen } from '@/screens/wallet/BankAccountsScreen';

const Stack = createNativeStackNavigator();

export function WalletStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Wallet" component={WalletScreen} />
      <Stack.Screen name="TopUp" component={TopUpScreen} />
      <Stack.Screen name="TransactionHistory" component={TransactionHistoryScreen} />
      <Stack.Screen name="FxConversion" component={FxConversionScreen} />
      <Stack.Screen name="BankAccounts" component={BankAccountsScreen} />
    </Stack.Navigator>
  );
}
