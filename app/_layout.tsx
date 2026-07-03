import 'react-native-reanimated';
import { useColorScheme } from '@/hooks/use-color-scheme';
import {
  EncodeSansSemiExpanded_400Regular,
  EncodeSansSemiExpanded_500Medium,
  EncodeSansSemiExpanded_600SemiBold,
  EncodeSansSemiExpanded_700Bold,
  EncodeSansSemiExpanded_800ExtraBold,
  useFonts
} from '@expo-google-fonts/encode-sans-semi-expanded';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Auth } from './(auth)/auth';
import { AuthProvider, useAuth } from './(auth)/authContext';


SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootContent() {
  const { accessToken } = useAuth();
  console.log('accessToken:', accessToken);
  if (!accessToken) {
    return (
    <LinearGradient
      colors={['#e6c0ff', '#ffffff', '#b1f8ed']}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <Auth />
    </LinearGradient>);
  }

  return (
    <LinearGradient
      colors={['#e6c0ff', '#ffffff', '#b1f8ed']}
      locations={[0, 0.5, 1]}
      style={styles.container}
    >
      <Stack screenOptions={{ contentStyle: { backgroundColor: 'transparent' } }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </LinearGradient>
  );
}



export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded, error] = useFonts({
    EncodeSansSemiExpanded_400Regular,
    EncodeSansSemiExpanded_500Medium,
    EncodeSansSemiExpanded_600SemiBold,
    EncodeSansSemiExpanded_700Bold,
    EncodeSansSemiExpanded_800ExtraBold,
  });

  useEffect(() => {
    if (error) console.log('Font error:', error);
    if (loaded) console.log('Fonts loaded successfully');
  }, [loaded, error]);
  useEffect(() => {
    if (loaded && !error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;
  console.warn('loaded:', loaded, 'error:', error);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AuthProvider>
        <RootContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});