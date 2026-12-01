import React from 'react';
import { Text, type ColorValue } from 'react-native';
import { Tabs } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BookOpen, ClipboardCheck, Home, Layers, UserRound, type LucideIcon } from 'lucide-react-native';
import { useTheme } from '@/theme/ThemeProvider';
import { useResponsive } from '@/theme/responsive';
import { fonts } from '@/theme/tokens';

const TABS: { name: string; title: string; icon: LucideIcon }[] = [
  { name: 'index', title: 'Home', icon: Home },
  { name: 'academy', title: 'Academy', icon: BookOpen },
  { name: 'simulations', title: 'Simulations', icon: Layers },
  { name: 'assessments', title: 'Assessments', icon: ClipboardCheck },
  { name: 'profile', title: 'Profile', icon: UserRound },
];

export default function TabsLayout() {
  const { colors, layout } = useTheme();
  const { width } = useResponsive();
  const insets = useSafeAreaInsets();
  // Wide windows (landscape tablets, desktop web) get a side rail; everything else keeps the bottom bar.
  const side = layout.isExpanded;
  // Five labels share the bar width; step the size down on very narrow phones.
  const labelSize = width < 340 ? 9 : width < 360 ? 9.5 : 10.5;

  /** Bottom-bar label that shrinks to fit instead of truncating ("Assessme…"). */
  const bottomLabel = (title: string) =>
    function BottomLabel({ color }: { color: ColorValue }) {
      return (
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          style={{ color, fontFamily: fonts.medium, fontSize: labelSize, lineHeight: 14, textAlign: 'center', alignSelf: 'stretch' }}
        >
          {title}
        </Text>
      );
    };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarPosition: side ? 'left' : 'bottom',
        tabBarVariant: side ? 'material' : 'uikit',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderColor: colors.border,
          elevation: 0,
          shadowOpacity: 0,
          ...(side
            ? { width: 232, minWidth: 232, maxWidth: 232, borderRightWidth: 1, borderTopWidth: 0, paddingTop: 12, paddingHorizontal: 8 }
            : { borderTopWidth: 1, height: 58 + insets.bottom, paddingTop: 4, paddingBottom: insets.bottom }),
        },
        tabBarLabelStyle: side ? { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 } : undefined,
      }}
    >
      {TABS.map(({ name, title, icon: Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarLabel: side ? undefined : bottomLabel(title),
            tabBarIcon: ({ color, size }) => <Icon color={color} size={size - 2} />,
          }}
        />
      ))}
    </Tabs>
  );
}
