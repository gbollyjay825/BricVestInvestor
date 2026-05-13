import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '@/screens/onboarding/SplashScreen';
import { OnboardingScreen } from '@/screens/onboarding/OnboardingScreen';
import { UserTypeScreen } from '@/screens/onboarding/UserTypeScreen';
import { RegisterScreen } from '@/screens/onboarding/RegisterScreen';
import { LoginScreen } from '@/screens/onboarding/LoginScreen';
import { KycIntroScreen } from '@/screens/kyc/KycIntroScreen';
import { KycBvnScreen } from '@/screens/kyc/KycBvnScreen';
import { KycDocumentScreen } from '@/screens/kyc/KycDocumentScreen';
import { KycSelfieScreen } from '@/screens/kyc/KycSelfieScreen';
import { KycAddressScreen } from '@/screens/kyc/KycAddressScreen';
import { KycStatusScreen } from '@/screens/kyc/KycStatusScreen';

const Stack = createNativeStackNavigator();

export function OnboardingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="UserType" component={UserTypeScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="KycIntro" component={KycIntroScreen} />
      <Stack.Screen name="KycBvn" component={KycBvnScreen} />
      <Stack.Screen name="KycDocument" component={KycDocumentScreen} />
      <Stack.Screen name="KycSelfie" component={KycSelfieScreen} />
      <Stack.Screen name="KycAddress" component={KycAddressScreen} />
      <Stack.Screen name="KycStatus" component={KycStatusScreen} />
    </Stack.Navigator>
  );
}
