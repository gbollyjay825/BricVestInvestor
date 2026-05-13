import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { InvestSelectScreen } from '@/screens/investment/InvestSelectScreen';
import { InvestCalculatorScreen } from '@/screens/investment/InvestCalculatorScreen';
import { InvestReviewScreen } from '@/screens/investment/InvestReviewScreen';
import { PaymentMethodScreen } from '@/screens/investment/PaymentMethodScreen';
import { PaymentProcessScreen } from '@/screens/investment/PaymentProcessScreen';
import { EscrowStatusScreen } from '@/screens/investment/EscrowStatusScreen';
import { InvestSuccessScreen } from '@/screens/investment/InvestSuccessScreen';

const Stack = createNativeStackNavigator();

export function InvestmentStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="InvestSelect" component={InvestSelectScreen} />
      <Stack.Screen name="InvestCalculator" component={InvestCalculatorScreen} />
      <Stack.Screen name="InvestReview" component={InvestReviewScreen} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
      <Stack.Screen name="PaymentProcess" component={PaymentProcessScreen} />
      <Stack.Screen name="EscrowStatus" component={EscrowStatusScreen} />
      <Stack.Screen name="InvestSuccess" component={InvestSuccessScreen} />
    </Stack.Navigator>
  );
}
