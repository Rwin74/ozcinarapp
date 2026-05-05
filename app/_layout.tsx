import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useFonts, Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, Poppins_700Bold } from '@expo-google-fonts/poppins';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

// Force light theme - custom theme with our brand colors
const LightTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: '#F7F9FC',
    card: '#FFFFFF',
    text: '#2D3748',
    border: '#EDF2F7',
    primary: '#FF6B6B',
  },
};

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  
  const [loaded, error] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={LightTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="ehliyet-siniflari" options={{ presentation: 'modal', title: 'Ehliyet Sınıfları' }} />
        <Stack.Screen name="ehliyet-harclari" options={{ presentation: 'modal', title: 'Ehliyet Harçları' }} />
        <Stack.Screen name="ders-baslama-tarihleri" options={{ presentation: 'modal', title: 'Ders Başlama Tarihleri' }} />
        <Stack.Screen name="sinav-tanitim-videolari" options={{ presentation: 'modal', title: 'Sınav Tanıtım Videoları' }} />
        <Stack.Screen name="egitim-alani-konumu" options={{ presentation: 'modal', title: 'Eğitim Alanı Konumu' }} />
        <Stack.Screen name="sinav-baslangic-noktasi" options={{ presentation: 'modal', title: 'Sınav Başlangıç Noktası' }} />
        <Stack.Screen name="e-sinav-konumu" options={{ presentation: 'modal', title: 'E-Sınav Konumu' }} />
        <Stack.Screen name="online-ders-videolari" options={{ presentation: 'modal', title: 'Online Ders Videoları' }} />
        <Stack.Screen name="trafik-isaretleri" options={{ presentation: 'modal', title: 'Trafik İşaretleri' }} />
        <Stack.Screen name="sss" options={{ presentation: 'modal', title: 'Sık Sorulan Sorular' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}
