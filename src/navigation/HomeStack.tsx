import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/screens/discovery/HomeScreen';
import { PropertyListScreen } from '@/screens/discovery/PropertyListScreen';
import { PropertySearchScreen } from '@/screens/discovery/PropertySearchScreen';
import { PropertyDetailScreen } from '@/screens/discovery/PropertyDetailScreen';
import { ConstructionTrackerScreen } from '@/screens/discovery/ConstructionTrackerScreen';

const Stack = createNativeStackNavigator();

export function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="PropertyList" component={PropertyListScreen} />
      <Stack.Screen name="PropertySearch" component={PropertySearchScreen} />
      <Stack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
      <Stack.Screen name="ConstructionTracker" component={ConstructionTrackerScreen} />
    </Stack.Navigator>
  );
}
