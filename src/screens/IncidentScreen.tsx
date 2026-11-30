import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

const SCENARIOS = [
  {
    key: 'link',
    icon: '🔗',
    title: 'I clicked a suspicious link',
    steps: [
      'Do not enter any password, OTP or card details on that page.',
      'If you already entered details, change that account password right now.',
      'Turn on two-factor authentication (2FA) for the account.',
      'Check your bank and card statements for unknown transactions.',
      'Run a scan with your phone\'s built-in security tool.',
    ],
  },
  {
    key: 'hacked',
    icon: '🚨',
    title: 'My account was hacked',
    steps: [
      'Try to log in and reset the password from the official app or website.',
      'Log out of all other devices in the account security settings.',
      'Turn on 2FA so only you can log in.',
      'Check the recovery email and phone number, and remove any you do not recognise.',
      'Warn your friends and contacts not to click messages sent from your account.',
    ],
  },
  {
    key: 'phone',
    icon: '📱',
    title: 'I think my phone is infected',
    steps: [
      'Turn on Airplane Mode to stop data being sent out.',
      'Uninstall apps you do not remember installing or that ask for odd permissions.',
      'Run a full scan with a trusted antivirus or your phone\'s security scanner.',
      'Change passwords for email and banking from a different, clean device.',
      'If problems continue, back up important photos and reset the phone to factory settings.',
    ],
  },
  {
    key: 'money',
    icon: '💸',
    title: 'I sent money to a scammer',
    steps: [
      'Contact your bank or payment app immediately and ask them to block or reverse the payment.',
      'Save all proof: chats, receipts, account numbers and screenshots.',
      'Report the scam to your country\'s cybercrime authority. In Pakistan, check the FIA NR3C website.',
      'Do not send more money, even if the scammer asks for a "fee" to release funds.',
    ],
  },
  {
    key: 'data',
    icon: '🪪',
    title: 'My personal data was leaked',
    steps: [
      'Change passwords on the affected accounts, starting with email.',
      'Use the Password Check feature in this app to see if your passwords were exposed.',
      'Turn on 2FA on your important accounts.',
      'Watch for suspicious calls or messages that use your real details.',
    ],
  },
];

export default function IncidentScreen() {
  const [openKey, setOpenKey] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.heading}>What happened?</Text>
      <Text style={styles.sub}>Tap a situation to see what to do right now.</Text>

      {SCENARIOS.map(s => {
        const isOpen = openKey === s.key;
        return (
          <View key={s.key} style={styles.card}>
            <TouchableOpacity
              style={styles.cardHeader}
              onPress={() => setOpenKey(isOpen ? null : s.key)}
              activeOpacity={0.8}
            >
              <View style={styles.iconBox}>
                <Text style={styles.icon}>{s.icon}</Text>
              </View>
              <Text style={styles.cardTitle}>{s.title}</Text>
              <Text style={styles.arrow}>{isOpen ? '⌃' : '›'}</Text>
            </TouchableOpacity>

            {isOpen && (
              <View style={styles.stepsBox}>
                {s.steps.map((step, index) => (
                  <View key={index} style={styles.stepRow}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}

      <Text style={styles.disclaimer}>
        If you are in danger or lost a large amount of money, contact local police or your bank right away.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  heading: { color: colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs, marginBottom: spacing.xl },

  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', padding: spacing.lg },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    backgroundColor: colors.primary + '22',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: { fontSize: 20 },
  cardTitle: { flex: 1, color: colors.text, fontSize: 15, fontWeight: '600' },
  arrow: { color: colors.textDim, fontSize: 22, marginLeft: spacing.sm },

  stepsBox: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.lg,
    backgroundColor: colors.surfaceAlt,
  },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: spacing.md },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary + '33',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: { color: colors.primary, fontWeight: '700', fontSize: 12 },
  stepText: { flex: 1, color: colors.textMuted, fontSize: 14, lineHeight: 20 },

  disclaimer: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: spacing.lg },
});