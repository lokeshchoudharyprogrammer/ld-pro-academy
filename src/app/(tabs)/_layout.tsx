import React from 'react';
import { Tabs } from 'expo-router/js-tabs';
import { BookOpen, ClipboardCheck, Home, Layers, UserRound } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { fonts } from '@/theme/tokens';

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.background, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Home color={color} size={size - 2} /> }} />
      <Tabs.Screen name="academy" options={{ title: 'Academy', tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size - 2} /> }} />
      <Tabs.Screen name="simulations" options={{ title: 'Simulations', tabBarIcon: ({ color, size }) => <Layers color={color} size={size - 2} /> }} />
      <Tabs.Screen name="assessments" options={{ title: 'Assessments', tabBarIcon: ({ color, size }) => <ClipboardCheck color={color} size={size - 2} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color, size }) => <UserRound color={color} size={size - 2} /> }} />
    </Tabs>
  );
}
