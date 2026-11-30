import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?';

function generatePassword(length: number): string {
  const all = UPPER + LOWER + NUMBERS + SYMBOLS;
  let result = '';
  for (let i = 0; i < length; i++) {
    result += all[Math.floor(Math.random() * all.length)];
  }
  return result;
}

const LENGTHS = [12, 16, 20, 24];

const SAVE_STEPS = [
  { title: 'Copy the password', desc: 'Press and hold the password box to select it, then copy it.' },
  { title: 'Open a password manager', desc: 'Use a trusted app such as Google Password Manager or Bitwarden.' },
  { title: 'Save it with the account', desc: 'Paste it in the password field and add the website or app name.' },
];

export default function PasswordGeneratorScreen() {
  const [length, setLength] = useState(16);
  const [password, setPassword] = useState(generatePassword(16));
  const [showTips, setShowTips] = useState(false);

  const regenerate = (newLength: number) => {
    setLength(newLength);
    setPassword(generatePassword(newLength));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.label}>Password length</Text>
      <View style={styles.row}>
        {LENGTHS.map(len => (
          <TouchableOpacity
            key={len}
            style={[styles.lengthChip, length === len && styles.lengthChipActive]}
            onPress={() => regenerate(len)}
            activeOpacity={0.8}
          >
            <Text style={[styles.lengthText, length === len && styles.lengthTextActive]}>{len}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.passwordBox}>
        <Text style={styles.passwordText} selectable>{password}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setPassword(generatePassword(length))}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>Generate New Password</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => setShowTips(!showTips)}
        activeOpacity={0.85}
      >
        <Text style={styles.secondaryText}>
          {showTips ? 'Hide saving tips' : 'How to save this password'}
        </Text>
      </TouchableOpacity>

      {showTips && (
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Save it safely in 3 steps</Text>
          {SAVE_STEPS.map((step, index) => (
            <View key={step.title} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.stepText}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDesc}>{step.desc}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.disclaimer}>
        This password is generated on your phone and is not sent anywhere. Never reuse it across accounts.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  label: { color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: spacing.md },
  row: { flexDirection: 'row', marginBottom: spacing.xl },
  lengthChip: {
    flex: 1,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  lengthChipActive: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark },
  lengthText: { color: colors.textMuted, fontWeight: '600' },
  lengthTextActive: { color: '#fff' },
  passwordBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  passwordText: { color: colors.primary, fontSize: 18, fontWeight: '600', fontFamily: 'monospace' },
  button: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  secondaryButton: { backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  secondaryText: { color: colors.primary, fontWeight: '600', fontSize: 15 },

  tipsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  tipsTitle: { color: colors.text, fontSize: 16, fontWeight: '700', marginBottom: spacing.lg },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.lg },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary + '22',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: { color: colors.primary, fontWeight: '700' },
  stepText: { flex: 1 },
  stepTitle: { color: colors.text, fontSize: 15, fontWeight: '600' },
  stepDesc: { color: colors.textMuted, fontSize: 13, marginTop: 2, lineHeight: 19 },

  disclaimer: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: spacing.lg },
});