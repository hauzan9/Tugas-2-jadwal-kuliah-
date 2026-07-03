import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts as usePlusJakartaSans,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import {
  useFonts as useInter,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import RingkasanScreen from './src/screens/RingkasanScreen';
import PertemuanScreen from './src/screens/PertemuanScreen';
import JadwalScreen from './src/screens/JadwalScreen';
import { colors, fonts } from './src/theme/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Ringkasan: { active: 'book', inactive: 'book-outline' },
  Pertemuan: { active: 'layers', inactive: 'layers-outline' },
  Jadwal: { active: 'calendar', inactive: 'calendar-outline' },
};

export default function App() {
  const [jakartaLoaded] = usePlusJakartaSans({
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });
  const [interLoaded] = useInter({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const fontsReady = jakartaLoaded && interLoaded;

  useEffect(() => {
    if (fontsReady) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsReady]);

  const onLayoutRootView = useCallback(() => {}, []);

  if (!fontsReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
        <StatusBar style="light" />
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarActiveTintColor: colors.indigo,
              tabBarInactiveTintColor: colors.slateLight,
              tabBarLabelStyle: {
                fontFamily: fonts.bodySemi,
                fontSize: 11.5,
                marginBottom: 4,
              },
              tabBarStyle: {
                height: 66,
                paddingTop: 8,
                paddingBottom: 10,
                backgroundColor: colors.surface,
                borderTopWidth: 1,
                borderTopColor: colors.line,
              },
              tabBarIcon: ({ focused, color, size }) => {
                const icon = TAB_ICONS[route.name];
                return (
                  <Ionicons
                    name={focused ? icon.active : icon.inactive}
                    size={size ? size - 2 : 20}
                    color={color}
                  />
                );
              },
            })}
          >
            <Tab.Screen
              name="Ringkasan"
              component={RingkasanScreen}
              options={{ title: 'Ringkasan' }}
            />
            <Tab.Screen
              name="Pertemuan"
              component={PertemuanScreen}
              options={{ title: 'Pertemuan' }}
            />
            <Tab.Screen
              name="Jadwal"
              component={JadwalScreen}
              options={{ title: 'Jadwal' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}
