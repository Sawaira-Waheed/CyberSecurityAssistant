import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './src/screens/HomeScreen';
import LinkCheckerScreen from './src/screens/LinkCheckerScreen';
import PasswordScreen from './src/screens/PasswordScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0f172a' },
          headerTintColor: '#f8fafc',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Cyber Assistant' }} />
        <Stack.Screen name="LinkChecker" component={LinkCheckerScreen} options={{ title: 'Link Checker' }} />
        <Stack.Screen name="Password" component={PasswordScreen} options={{ title: 'Password Check' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}