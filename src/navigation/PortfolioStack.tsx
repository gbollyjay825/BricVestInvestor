import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PortfolioScreen } from '@/screens/portfolio/PortfolioScreen';
import { PortfolioPropertyScreen } from '@/screens/portfolio/PortfolioPropertyScreen';
import { ReturnsHistoryScreen } from '@/screens/portfolio/ReturnsHistoryScreen';
import { OwnershipCertScreen } from '@/screens/portfolio/OwnershipCertScreen';

const Stack = createNativeStackNavigator();

export function PortfolioStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Portfolio" component={PortfolioScreen} />
      <Stack.Screen name="PortfolioProperty" component={PortfolioPropertyScreen} />
      <Stack.Screen name="ReturnsHistory" component={ReturnsHistoryScreen} />
      <Stack.Screen name="OwnershipCert" component={OwnershipCertScreen} />
    </Stack.Navigator>
  );
}
