import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CreatorProfileScreen } from './src/screens';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <CreatorProfileScreen />
    </SafeAreaProvider>
  );
}
