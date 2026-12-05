import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { Text, View } from 'react-native';
import { restoreSession } from '../src/api/session';
import { restoreTheme } from '../src/theme';
import { ToastHost } from '../src/components/Toast';
import { frame } from '../src/tokens';

export default function RootLayout() {
  useEffect(() => {
    void restoreSession();
    void restoreTheme();
  }, []);

  const [ready, error] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: '#181b25', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <StatusBar hidden />
        <Text style={{ color: '#ffffff' }}>{error ? String(error) : 'Loading fonts'}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000000', alignItems: 'center', justifyContent: 'center' }}>
      <StatusBar hidden />
      <View style={{ width: frame.width, height: frame.height }}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: '#000000' },
          }}
        />
        <ToastHost />
      </View>
    </View>
  );
}
