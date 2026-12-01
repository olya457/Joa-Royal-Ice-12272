import { MotionPressable as Pressable } from '../components/motion';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Pressable as NativePressable,
  Text,
  View,
} from 'react-native';
import {
  DarkTheme,
  NavigationContainer,
  useNavigation,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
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
import { useMotion } from '../components/motion';
import { useLayout } from '../hooks/useLayout';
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
            borderColor: '#203c56',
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
            {section === 'Cafe' ? 'WINTER CAFE' : 'CRYSTAL ICE PALACE'}
          </Text>
          <Text style={[s.small, { fontSize: 10 }]}>
            Crystal Ice Palace · Winter experiences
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
function FloatingNavigation({
  active,
  onSelect,
  onLongPress,
}: {
  active: string;
  onSelect: (name: (typeof names)[number]) => void;
  onLongPress?: (name: (typeof names)[number]) => void;
}) {
  const { railWidth, insets } = useLayout();
  const side = railWidth > 0;
  return (
    <SafeAreaView
      edges={['left', 'right']}
      style={{
        height: side ? '100%' : 100,
        width: side ? 100 + insets.left : undefined,
        backgroundColor: colors.bg,
      }}
    >
      <View
        style={{
          position: 'absolute',
          bottom: 20,
          top: side ? insets.top + 20 : undefined,
          left: side ? insets.left + 20 : 20,
          right: side ? 16 : 20,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            width: side ? 64 : '100%',
            maxWidth: 460,
            height: side ? '100%' : 64,
            maxHeight: side ? 320 : undefined,
            flexDirection: side ? 'column' : 'row',
            alignItems: 'center',
            paddingHorizontal: 8,
            paddingVertical: side ? 8 : 0,
            borderRadius: 32,
            borderWidth: 1,
            borderColor: '#315675',
            backgroundColor: '#0b2037',
            shadowColor: '#000',
            shadowOpacity: 0.3,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 5 },
            elevation: 8,
          }}
        >
          <ScrollView
            horizontal={!side}
            scrollEnabled={side}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={{ flex: 1, width: '100%' }}
            contentContainerStyle={{
              flexGrow: 1,
              flexDirection: side ? 'column' : 'row',
              alignItems: 'center',
              minHeight: side ? 280 : undefined,
            }}
          >
            {names.map(name => (
              <NativePressable
                key={name}
                accessibilityRole="tab"
                accessibilityLabel={name}
                accessibilityState={{ selected: name === active }}
                onPress={() => onSelect(name)}
                onLongPress={() => onLongPress?.(name)}
                style={({ pressed }) => ({
                  flex: 1,
                  height: 56,
                  minHeight: 48,
                  width: side ? 48 : undefined,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: pressed ? 0.7 : 1,
                })}
              >
                <View
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 23,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor:
                      name === active ? '#17679f' : 'transparent',
                  }}
                >
                  <Icon
                    name={name}
                    size={25}
                    color={name === active ? '#ffffff' : '#b5cbe0'}
                  />
                </View>
              </NativePressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}
function MainTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <FloatingNavigation
      active={state.routes[state.index].name}
      onSelect={name => {
        const route = state.routes.find(item => item.name === name);
        if (!route) {
          return;
        }
        const event = navigation.emit({
          type: 'tabPress',
          target: route.key,
          canPreventDefault: true,
        });
        if (
          name !== state.routes[state.index].name &&
          !event.defaultPrevented
        ) {
          navigation.navigate(name);
        }
      }}
      onLongPress={name => {
        const route = state.routes.find(item => item.name === name);
        if (route) {
          navigation.emit({ type: 'tabLongPress', target: route.key });
        }
      }}
    />
  );
}
function Tabs() {
  const motion = useMotion();
  const { railWidth } = useLayout();
  return (
    <Tab.Navigator
      tabBar={props => <MainTabBar {...props} />}
      screenOptions={({ route }) => ({
        header: () => <Header section={route.name} />,
        animation: motion ? 'fade' : 'none',
        tabBarPosition: railWidth > 0 ? 'left' : 'bottom',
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
  const navigation = useNavigation<NativeStackNavigationProp<Routes>>();
  return (
    <FloatingNavigation
      active={section}
      onSelect={name => navigation.popTo('Tabs', { screen: name })}
    />
  );
}
export function AppNavigator() {
  const motion = useMotion();
  const { railWidth } = useLayout();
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
          if (route.name === 'Settings') {
            return (
              <SafeAreaView style={s.screen} edges={['top', 'bottom']}>
                {children}
              </SafeAreaView>
            );
          }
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
                {
                  flexDirection:
                    route.name !== 'Tabs' && railWidth > 0
                      ? 'row-reverse'
                      : 'column',
                },
              ]}
            >
              <View key="screen-content" style={s.flex}>
                {children}
              </View>
              {route.name !== 'Tabs' && (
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
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Rules" component={RulesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
