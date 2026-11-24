import { MotionPressable as Pressable } from '../components/motion';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import {
  DarkTheme,
  NavigationContainer,
  useNavigation,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, Icon, IconButton, s } from '../components/ui';
import { useApp } from '../state/AppContext';
import { Onboarding, Splash } from '../screens/Welcome';
import { BookingScreen, RinkScreen, SkatingScreen } from '../screens/Skating';
import { CafeScreen, CartScreen, FoodScreen } from '../screens/Cafe';
import { OrdersScreen, ReceiptScreen, TicketsScreen } from '../screens/Records';
import {
  AcademyScreen,
  ActivitiesScreen,
  ActivityScreen,
  LessonScreen,
  SavedScreen,
} from '../screens/Explore';
import { MapScreen } from '../screens/Map';
import { RulesScreen, SettingsScreen } from '../screens/Settings';
import { LibraryScreen, ResourceScreen } from '../screens/Library';
import { useLayout } from '../hooks/useLayout';
import { useMotion } from '../components/motion';
import { Routes } from './types';
const Stack = createNativeStackNavigator<Routes>();
const Tab = createBottomTabNavigator();
const names = ['Skating', 'Cafe', 'Activities', 'Academy', 'Map'] as const;
function Header({ section = 'Skating' }: { section?: string }) {
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const { data } = useApp();
  const count = Object.values(data.cart).reduce((a, b) => a + b, 0);
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{ backgroundColor: colors.bg }}
    >
      <View
        style={[
          s.row,
          {
            paddingHorizontal: 16,
            paddingVertical: 13,
            borderBottomWidth: 1,
            borderColor: '#20162e',
            gap: 10,
          },
        ]}
      >
        <Icon name="crown" size={25} />
        <View style={s.flex}>
          <Text
            numberOfLines={2}
            style={{ fontSize: 10, letterSpacing: 1.6, color: colors.accent }}
          >
            {section === 'Cafe' ? 'WINTER CAFE' : 'ROYAL ICE SKATING PALACE'}
          </Text>
          <Text style={[s.small, { fontSize: 10 }]}>
            Organized by Casino Joa
          </Text>
        </View>
        <IconButton
          name={section === 'Academy' ? 'saved' : 'ticket'}
          label={section === 'Academy' ? 'Saved lessons' : 'My tickets'}
          onPress={() =>
            navigation.navigate(section === 'Academy' ? 'Saved' : 'Tickets')
          }
        />
        {section === 'Cafe' && (
          <Pressable
            accessibilityLabel={`Cart, ${count} items`}
            onPress={() => navigation.navigate('Cart')}
            style={s.row}
          >
            <Icon name="bag" size={19} />
            <Text style={s.small}>{count}</Text>
          </Pressable>
        )}
        <Pressable
          accessibilityLabel="Settings"
          onPress={() => navigation.navigate('Settings')}
          style={{
            minWidth: 44,
            minHeight: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="settings" size={20} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
function Tabs() {
  const { railWidth } = useLayout();
  const wide = railWidth > 0;
  const motion = useMotion();
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        header: () => <Header section={route.name} />,
        animation: motion ? 'fade' : 'none',
        tabBarPosition: wide ? 'left' : 'bottom',
        tabBarLabelPosition: 'below-icon',
        tabBarStyle: {
          backgroundColor: '#160e25',
          borderTopColor: colors.border,
          height: wide ? undefined : 64 + insets.bottom,
          width: wide ? railWidth : undefined,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 10, marginBottom: 5 },
        tabBarIcon: ({ focused }) => (
          <View
            style={{
              backgroundColor: focused ? '#352050' : 'transparent',
              paddingHorizontal: 15,
              paddingVertical: 4,
              borderRadius: 16,
            }}
          >
            <Icon name={route.name} size={21} />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Skating" component={SkatingScreen} />
      <Tab.Screen name="Cafe" component={CafeScreen} />
      <Tab.Screen name="Activities" component={ActivitiesScreen} />
      <Tab.Screen name="Academy" component={AcademyScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
    </Tab.Navigator>
  );
}
function DetailTabs({ section }: { section: string }) {
  const { railWidth } = useLayout();
  const wide = railWidth > 0;
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: wide ? 'column' : 'row',
        width: wide ? railWidth + insets.left : undefined,
        paddingLeft: insets.left,
        paddingRight: wide ? 0 : insets.right,
        paddingTop: 10,
        paddingBottom: Math.max(insets.bottom, 12),
        borderTopWidth: 1,
        borderColor: colors.border,
        backgroundColor: '#160e25',
      }}
    >
      {names.map(name => (
        <Pressable
          key={name}
          accessibilityRole="tab"
          accessibilityState={{ selected: name === section }}
          onPress={() => navigation.popTo('Tabs', { screen: name })}
          style={{
            flex: wide ? undefined : 1,
            minHeight: 64,
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <View
            style={{
              paddingHorizontal: 13,
              paddingVertical: 4,
              borderRadius: 18,
              backgroundColor: section === name ? '#352050' : 'transparent',
            }}
          >
            <Icon name={name} size={20} />
          </View>
          <Text style={{ color: colors.muted, fontSize: 10 }}>{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}
export function AppNavigator() {
  const layout = useLayout();
  const motion = useMotion();
  const { data, ready } = useApp();
  const [splash, setSplash] = useState(true);
  const finish = useCallback(() => setSplash(false), []);
  if (splash) {
    return <Splash onFinish={finish} />;
  }
  if (!ready) {
    return (
      <View style={[s.screen, { justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }
  if (!data.onboarded) {
    return <Onboarding />;
  }
  return (
    <NavigationContainer
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: colors.bg,
          card: colors.card,
          text: colors.text,
          primary: colors.accent,
          border: colors.border,
        },
      }}
    >
      <Stack.Navigator
        screenOptions={({ route }) => ({
          header: () => (
            <Header
              section={
                ['Food', 'Cart', 'Orders'].includes(route.name) ||
                (route.name === 'Receipt' && route.params?.kind === 'order')
                  ? 'Cafe'
                  : ['Lesson', 'Saved', 'Library', 'Resource'].includes(
                      route.name,
                    )
                  ? 'Academy'
                  : route.name === 'Activity'
                  ? 'Activities'
                  : 'Skating'
              }
            />
          ),
          animation: motion ? 'fade_from_bottom' : 'none',
          contentStyle: { backgroundColor: colors.bg },
        })}
        screenLayout={({ children, route }) => {
          const section =
            ['Food', 'Cart', 'Orders'].includes(route.name) ||
            (route.name === 'Receipt' && route.params?.kind === 'order')
              ? 'Cafe'
              : ['Lesson', 'Saved', 'Library', 'Resource'].includes(route.name)
              ? 'Academy'
              : route.name === 'Activity'
              ? 'Activities'
              : 'Skating';
          return (
            <View
              style={[
                s.screen,
                { flexDirection: layout.railWidth > 0 ? 'row' : 'column' },
              ]}
            >
              {route.name !== 'Tabs' && layout.railWidth > 0 && (
                <DetailTabs key="wide-nav" section={section} />
              )}
              <View key="screen-content" style={s.flex}>
                {children}
              </View>
              {route.name !== 'Tabs' && !layout.railWidth && (
                <DetailTabs key="bottom-nav" section={section} />
              )}
            </View>
          );
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={Tabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Rink" component={RinkScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="Receipt" component={ReceiptScreen} />
        <Stack.Screen name="Tickets" component={TicketsScreen} />
        <Stack.Screen name="Orders" component={OrdersScreen} />
        <Stack.Screen name="Food" component={FoodScreen} />
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen name="Activity" component={ActivityScreen} />
        <Stack.Screen name="Lesson" component={LessonScreen} />
        <Stack.Screen name="Saved" component={SavedScreen} />
        <Stack.Screen name="Library" component={LibraryScreen} />
        <Stack.Screen name="Resource" component={ResourceScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Rules" component={RulesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
