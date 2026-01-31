import 'react-native-gesture-handler';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MMKV } from 'react-native-mmkv';

import ApplicationNavigator from '@/navigation/Application';
import { ThemeProvider } from '@/theme';
import '@/translations';
import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect, useState } from 'react';

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
    queries: {
      retry: false,
    },
  },
});

export const storage = new MMKV();

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
   useEffect(() => {
    const initializeApp = async () => {
      const userData = storage.getString("token");
      if (userData) setIsAuthenticated(true);
      setIsLoading(false);
      // SplashScreen.hide(); // 👈 only hide after checking auth
    };

     initializeApp();
  }, []);
   if (isLoading) return null;
  return (
    <Provider store={store}>
    <GestureHandlerRootView>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider storage={storage}>
          <ApplicationNavigator isAuthenticated={isAuthenticated} />
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
    </Provider>
  );
}

export default App;
