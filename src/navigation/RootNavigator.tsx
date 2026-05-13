import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingStack } from './OnboardingStack';
import { MainTabs } from './MainTabs';
import { InvestmentStack } from './InvestmentStack';

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingStack} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen
        name="InvestStack"
        component={InvestmentStack}
        options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }}
      />
    </Stack.Navigator>
  );
}
