import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    KriyaSerif: require('../assets/fonts/SpaceMono-Regular.ttf'), // replace with any small TTF
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <Stack screenOptions={{
      headerShown: false,
      animation: 'fade',
      contentStyle: { backgroundColor: '#0B1220' },
    }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add-task" options={{ presentation: 'modal' }} />
      <Stack.Screen name="shloka/[id]" />
    </Stack>
  );
}
