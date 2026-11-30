import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

// Each rule adds 1 point. Max score is 6.
const RULES = [
  { test: (p: string) => p.length >= 8, tip: 'Use at least 8 characters' },
  { test: (p: string) => p.length >= 12, tip: 'Use 12 or more characters' },
  { test: (p: string) => /[a-z]/.test(p), tip: 'Add lowercase letters (a-z)' },
  { test: (p: string) => /[A-Z]/.test(p), tip: 'Add uppercase letters (A-Z)' },
  { test: (p: string) => /[0-9]/.test(p), tip: 'Add numbers (0-9)' },
  { test: (p: string) => /[^A-Za-z0-9]/.test(p), tip: 'Add symbols (!@#$...)' },
];

function evaluate(password: string) {
  const passed = RULES.filter(r => r.test(password)).length;
  const missing = RULES.filter(r => !r.test(password)).map(r => r.tip);

  if (password.length === 0) {
    return { label: '', color: colors.border, percent: 0, tips: [] as string[] };
  }
  if (passed <= 2) {
    return { label: 'Weak', color: colors.danger, percent: passed / 6, tips: missing };
  }
  if (passed <= 4) {
    return { label: 'Medium', color: colors.warning, percent: passed / 6, tips: missing };
  }
  return { label: 'Strong', color: colors.success, percent: passed / 6, tips: missing };
}

export default function PasswordStrengthScreen() {
  const [password, setPassword] = useState('');
  const result = evaluate(password);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.label}>Type a password to test</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="Password"
        placeholderTextColor={colors.textDim}
      />
      <Text style={styles.privacy}>This check runs on your phone. Nothing is sent anywhere.</Text>

      {password.length > 0 && (
        <View style={styles.resultBox}>
          <View style={styles.barBackground}>
            <View style={[styles.barFill, { width: `${result.percent * 100}%`, backgroundColor: result.color }]} />
          </View>
          <Text style={[styles.strengthText, { color: result.color }]}>{result.label}</Text>

          {result.tips.length > 0 && (
            <View style={{ marginTop: spacing.md }}>
              <Text style={styles.tipsTitle}>To make it stronger:</Text>
              {result.tips.map(tip => (
                <Text key={tip} style={styles.tip}>• {tip}</Text>
              ))}
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  label: { color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: spacing.md },
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    fontSize: 16,
  },
  privacy: { color: colors.textDim, fontSize: 12, marginTop: spacing.sm },
  resultBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    marginTop: spacing.xl,
  },
  barBackground: {
    height: 10,
    backgroundColor: colors.surfaceAlt,
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: { height: 10, borderRadius: 5 },
  strengthText: { fontSize: 20, fontWeight: '700', marginTop: spacing.md },
  tipsTitle: { color: colors.textMuted, fontSize: 14, fontWeight: '600', marginBottom: spacing.sm },
  tip: { color: colors.textMuted, fontSize: 14, marginTop: 4 },
});