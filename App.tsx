import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { MotionProvider } from './src/components/motion';
import { AppProvider } from './src/state/AppContext';
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <MotionProvider>
        <AppProvider>
          <AppNavigator />
        </AppProvider>
      </MotionProvider>
    </SafeAreaProvider>
  );
}
