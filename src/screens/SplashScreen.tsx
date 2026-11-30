import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AppLogo from '../components/AppLogo';
import { colors, spacing } from '../theme';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <AppLogo size={120} />
      <Text style={styles.title}>Cyber Assistant</Text>
      <Text style={styles.sub}>Stay safe online</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
    marginTop: spacing.xl,
  },
  sub: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: spacing.xs,
  },
});