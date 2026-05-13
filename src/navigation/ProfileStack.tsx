import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { EditProfileScreen } from '@/screens/profile/EditProfileScreen';
import { SecurityScreen } from '@/screens/profile/SecurityScreen';
import { DocumentsScreen } from '@/screens/profile/DocumentsScreen';
import { ReferralScreen } from '@/screens/profile/ReferralScreen';
import { NotificationsScreen } from '@/screens/profile/NotificationsScreen';
import { HelpScreen } from '@/screens/profile/HelpScreen';
import { SettingsScreen } from '@/screens/profile/SettingsScreen';
import { BankAccountsScreen } from '@/screens/wallet/BankAccountsScreen';

const Stack = createNativeStackNavigator();

export function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Security" component={SecurityScreen} />
      <Stack.Screen name="Documents" component={DocumentsScreen} />
      <Stack.Screen name="Referral" component={ReferralScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Help" component={HelpScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="BankAccounts" component={BankAccountsScreen} />
    </Stack.Navigator>
  );
}
