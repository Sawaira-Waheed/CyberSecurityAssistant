import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import LinkCheckerScreen from './src/screens/LinkCheckerScreen';
import PasswordScreen from './src/screens/PasswordScreen';
import PasswordGeneratorScreen from './src/screens/PasswordGeneratorScreen';
import PasswordStrengthScreen from './src/screens/PasswordStrengthScreen';
import ChatScreen from './src/screens/ChatScreen';
import MessageAnalyzerScreen from './src/screens/MessageAnalyzerScreen';
import IncidentScreen from './src/screens/IncidentScreen';
import TipsQuizScreen from './src/screens/TipsQuizScreen';
import WifiSafetyScreen from './src/screens/WifiSafetyScreen';
import CveScreen from './src/screens/CveScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  // Show the splash screen for 2 seconds, then open the app
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0B1120' },
          headerTintColor: '#F8FAFC',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Cyber Assistant' }} />
        <Stack.Screen name="LinkChecker" component={LinkCheckerScreen} options={{ title: 'Link Checker' }} />
        <Stack.Screen name="Password" component={PasswordScreen} options={{ title: 'Password Check' }} />
        <Stack.Screen name="PasswordGenerator" component={PasswordGeneratorScreen} options={{ title: 'Password Generator' }} />
        <Stack.Screen name="PasswordStrength" component={PasswordStrengthScreen} options={{ title: 'Password Strength' }} />
        <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Security Assistant' }} />
        <Stack.Screen name="MessageAnalyzer" component={MessageAnalyzerScreen} options={{ title: 'Scam Analyzer' }} />
        <Stack.Screen name="Incident" component={IncidentScreen} options={{ title: 'Incident Response' }} />
        <Stack.Screen name="TipsQuiz" component={TipsQuizScreen} options={{ title: 'Tips & Quiz' }} />
        <Stack.Screen name="WifiSafety" component={WifiSafetyScreen} options={{ title: 'Wi-Fi Safety' }} />
        <Stack.Screen name="Cve" component={CveScreen} options={{ title: 'CVE Lookup' }} />
        <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'My History' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}