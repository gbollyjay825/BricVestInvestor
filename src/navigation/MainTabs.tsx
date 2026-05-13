import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BarChart3, Building2, Home, User, Wallet } from 'lucide-react-native';
import { HomeStack } from './HomeStack';
import { PortfolioStack } from './PortfolioStack';
import { WalletStack } from './WalletStack';
import { MortgageStack } from './MortgageStack';
import { ProfileStack } from './ProfileStack';
import { colors, palette } from '@/theme/tokens';

const Tab = createBottomTabNavigator();

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: 'rgba(255,255,255,0.96)',
          borderTopColor: colors.hairline,
          borderTopWidth: 1,
          height: 84,
          paddingTop: 8,
          paddingBottom: 28,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 0.1,
        },
        tabBarActiveTintColor: palette.p600,
        tabBarInactiveTintColor: colors.ink50,
        tabBarIcon: ({ focused, color, size }) => {
          const sw = focused ? 2 : 1.7;
          const I =
            route.name === 'HomeTab'
              ? Home
              : route.name === 'PortfolioTab'
                ? BarChart3
                : route.name === 'WalletTab'
                  ? Wallet
                  : route.name === 'MortgageTab'
                    ? Building2
                    : User;
          return <I size={22} color={color} strokeWidth={sw} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Explore' }} />
      <Tab.Screen name="PortfolioTab" component={PortfolioStack} options={{ title: 'Portfolio' }} />
      <Tab.Screen name="WalletTab" component={WalletStack} options={{ title: 'Wallet' }} />
      <Tab.Screen name="MortgageTab" component={MortgageStack} options={{ title: 'Loans' }} />
      <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}
