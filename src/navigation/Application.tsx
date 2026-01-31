import type { RootStackParamList } from '@/navigation/types';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Paths } from '@/navigation/paths';
import { useTheme } from '@/theme';

import { Example, Home, OtpScreen, Startup } from '@/screens';

const Stack = createStackNavigator<RootStackParamList>();
type Props = {
  isAuthenticated: boolean;
};

function ApplicationNavigator({ isAuthenticated }: Props) {
  const { navigationTheme, variant } = useTheme();

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={navigationTheme}>
        <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
          {!isAuthenticated ?(<>
          <Stack.Screen component={Example} name={Paths.Example} />
          <Stack.Screen component={Startup} name={Paths.Startup} />
          <Stack.Screen component={OtpScreen} name={Paths.OtpScreen} />
          </>):null}
          
          <Stack.Screen component={Home} name={Paths.Home} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default ApplicationNavigator;
