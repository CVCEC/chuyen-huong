import { Andika_400Regular, Andika_700Bold } from '@expo-google-fonts/andika';
import { Baloo2_700Bold, Baloo2_800ExtraBold } from '@expo-google-fonts/baloo-2';
import { Nunito_600SemiBold, Nunito_800ExtraBold, useFonts } from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { TrauConProvider } from '@/components/trau-con';
import { useChu } from '@/i18n';
import { MAU } from '@/theme';
import { napTienDo } from '@/tien-do';

SplashScreen.preventAutoHideAsync().catch(() => {});

function ngonCuaMay(): 'vi' | 'en' {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  } catch {
    return 'en';
  }
}

function KhungApp() {
  const chu = useChu();
  return (
    <TrauConProvider chuTiep={chu.tiepTuc}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: MAU.nen } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="chao" options={{ gestureEnabled: false }} />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="bai/[ma]" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
        <Stack.Screen name="kiem-tra" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
        <Stack.Screen name="ho-so" options={{ presentation: 'modal' }} />
      </Stack>
    </TrauConProvider>
  );
}

export default function RootLayout() {
  const [fontXong, loiFont] = useFonts({
    Nunito_600SemiBold, Nunito_800ExtraBold, Baloo2_700Bold, Baloo2_800ExtraBold, Andika_400Regular, Andika_700Bold,
  });
  const [napXong, setNapXong] = useState(false);
  useEffect(() => {
    napTienDo(ngonCuaMay()).finally(() => setNapXong(true));
  }, []);
  const sanSang = (fontXong || !!loiFont) && napXong;
  useEffect(() => {
    if (sanSang) SplashScreen.hideAsync().catch(() => {});
  }, [sanSang]);
  if (!sanSang) return null;
  return (
    <SafeAreaProvider>
      <KhungApp />
    </SafeAreaProvider>
  );
}
