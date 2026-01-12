import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importing screen components
import DasboardScreen from '@/screens/DasboardScreen';

// Creating a stack navigator
const Stack = createStackNavigator();

const headerOptions = {
  headerShown: false,
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="DashboardScreen" screenOptions={headerOptions}>
        <Stack.Screen name="DashboardScreen" component={DasboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}