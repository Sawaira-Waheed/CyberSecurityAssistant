import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

const QUESTIONS = [
  { key: 'password', text: 'Does the Wi-Fi need a password to connect?', safeIfYes: true },
  { key: 'open', text: 'Is it a free or open network (no password, e.g. at a cafe or airport)?', safeIfYes: false },
  { key: 'vpn', text: 'Are you using a trusted VPN right now?', safeIfYes: true },
  { key: 'banking', text: 'Do you plan to do banking or enter passwords on this network?', safeIfYes: false },
  { key: 'https', text: 'Will you only visit websites that start with https://?', safeIfYes: true },
];

const TIPS = [
  'Avoid banking and logging into important accounts on open Wi-Fi.',
  'Use mobile data for sensitive tasks if Wi-Fi looks unfamiliar.',
  'Turn off auto-connect to open networks in your phone settings.',
  'Forget old Wi-Fi networks you no longer use.',
  'Use a trusted VPN on public networks.',
];

export default function WifiSafetyScreen() {
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});

  const setAnswer = (key: string, value: boolean) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const answered = QUESTIONS.filter(q => answers[q.key] !== undefined && answers[q.key] !== null).length;

  // Count risky answers: a "risky" answer is one that goes against the safeIfYes rule
  const risky = QUESTIONS.filter(q => {
    const a = answers[q.key];
    if (a === undefined || a === null) return false;
    return a !== q.safeIfYes;
  }).length;

  let verdict = { label: '', color: colors.textDim, text: '' };
  if (answered === QUESTIONS.length) {
    if (risky === 0) {
      verdict = { label: 'Low risk', color: colors.success, text: 'This network looks reasonably safe for everyday use.' };
    } else if (risky <= 2) {
      verdict = { label: 'Medium risk', color: colors.warning, text: 'Be careful. Avoid sensitive tasks on this network.' };
    } else {
      verdict = { label: 'High risk', color: colors.danger, text: 'Do not do banking or enter passwords here. Use mobile data or a trusted VPN.' };
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.heading}>Check this Wi-Fi</Text>
      <Text style={styles.sub}>Answer a few quick questions about the network you are using.</Text>

      {QUESTIONS.map(q => {
        const a = answers[q.key];
        return (
          <View key={q.key} style={styles.questionCard}>
            <Text style={styles.questionText}>{q.text}</Text>
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.choice, a === true && styles.choiceActive]}
                onPress={() => setAnswer(q.key, true)}
                activeOpacity={0.8}
              >
                <Text style={[styles.choiceText, a === true && styles.choiceTextActive]}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.choice, a === false && styles.choiceActive]}
                onPress={() => setAnswer(q.key, false)}
                activeOpacity={0.8}
              >
                <Text style={[styles.choiceText, a === false && styles.choiceTextActive]}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        );
      })}

      {answered === QUESTIONS.length && (
        <View style={[styles.resultBox, { borderColor: verdict.color }]}>
          <Text style={[styles.verdictLabel, { color: verdict.color }]}>{verdict.label}</Text>
          <Text style={styles.verdictText}>{verdict.text}</Text>
        </View>
      )}

      <Text style={styles.sectionTitle}>Public Wi-Fi tips</Text>
      {TIPS.map(tip => (
        <View key={tip} style={styles.tipCard}>
          <Text style={styles.tipDot}>•</Text>
          <Text style={styles.tipText}>{tip}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  heading: { color: colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs, marginBottom: spacing.xl },

  questionCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  questionText: { color: colors.text, fontSize: 15, lineHeight: 21, marginBottom: spacing.md },
  row: { flexDirection: 'row' },
  choice: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  choiceActive: { backgroundColor: colors.primaryDark, borderColor: colors.primaryDark },
  choiceText: { color: colors.textMuted, fontWeight: '600' },
  choiceTextActive: { color: '#fff' },

  resultBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.xl,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  verdictLabel: { fontSize: 20, fontWeight: '700', marginBottom: spacing.sm },
  verdictText: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },

  sectionTitle: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  tipDot: { color: colors.primary, fontSize: 16, marginRight: spacing.sm, lineHeight: 20 },
  tipText: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },
});