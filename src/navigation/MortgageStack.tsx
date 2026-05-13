import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MortgageIntroScreen } from '@/screens/mortgage/MortgageIntroScreen';
import { MortgagePrequalScreen } from '@/screens/mortgage/MortgagePrequalScreen';
import { LoanOffersScreen } from '@/screens/mortgage/LoanOffersScreen';
import { LoanDetailScreen } from '@/screens/mortgage/LoanDetailScreen';

const Stack = createNativeStackNavigator();

export function MortgageStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MortgageIntro" component={MortgageIntroScreen} />
      <Stack.Screen name="MortgagePrequal" component={MortgagePrequalScreen} />
      <Stack.Screen name="LoanOffers" component={LoanOffersScreen} />
      <Stack.Screen name="LoanDetail" component={LoanDetailScreen} />
    </Stack.Navigator>
  );
}
