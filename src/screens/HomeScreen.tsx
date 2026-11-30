import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <Text style={styles.heroIcon}>🛡️</Text>
          <Text style={styles.heroTitle}>Stay Safe Online</Text>
          <Text style={styles.heroSub}>Quick security checks, right from your phone.</Text>
        </View>

        <TouchableOpacity
          style={styles.chatCard}
          onPress={() => navigation.navigate('Chat')}
          activeOpacity={0.85}
        >
          <View style={styles.chatIconBox}>
            <Text style={styles.icon}>💬</Text>
          </View>
          <View style={styles.chatText}>
            <Text style={styles.chatTitle}>Got a security doubt?</Text>
            <Text style={styles.chatSub}>Ask me anything. Get a clear answer in seconds.</Text>
          </View>
          <Text style={styles.chatArrow}>›</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Explore</Text>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('LinkChecker')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.primary + '22' }]}>
            <Text style={styles.icon}>🔗</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Link Checker</Text>
            <Text style={styles.featureDesc}>Check if a URL is known to be dangerous</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('Password')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.accent + '22' }]}>
            <Text style={styles.icon}>🔑</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Password Check</Text>
            <Text style={styles.featureDesc}>See if a password appeared in data breaches</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('MessageAnalyzer')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.warning + '22' }]}>
            <Text style={styles.icon}>📩</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Scam Message Analyzer</Text>
            <Text style={styles.featureDesc}>Paste an SMS or email to check for scam signs</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('PasswordGenerator')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.success + '22' }]}>
            <Text style={styles.icon}>🎲</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Password Generator</Text>
            <Text style={styles.featureDesc}>Create a strong random password</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('PasswordStrength')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.warning + '22' }]}>
            <Text style={styles.icon}>📊</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Password Strength</Text>
            <Text style={styles.featureDesc}>Test how strong your password is</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('Incident')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.danger + '22' }]}>
            <Text style={styles.icon}>🚨</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Incident Response</Text>
            <Text style={styles.featureDesc}>Step-by-step help if you were hacked or scammed</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('TipsQuiz')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.accent + '22' }]}>
            <Text style={styles.icon}>🧠</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Tips & Quiz</Text>
            <Text style={styles.featureDesc}>Learn safety basics and test yourself</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('WifiSafety')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.primary + '22' }]}>
            <Text style={styles.icon}>📶</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>Wi-Fi Safety</Text>
            <Text style={styles.featureDesc}>Check if the Wi-Fi you are using is safe</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('Cve')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.danger + '22' }]}>
            <Text style={styles.icon}>🐞</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>CVE Lookup</Text>
            <Text style={styles.featureDesc}>Look up a vulnerability by its CVE ID</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.featureCard}
          onPress={() => navigation.navigate('History')}
          activeOpacity={0.8}
        >
          <View style={[styles.iconBox, { backgroundColor: colors.textDim + '33' }]}>
            <Text style={styles.icon}>🕘</Text>
          </View>
          <View style={styles.featureText}>
            <Text style={styles.featureTitle}>My History</Text>
            <Text style={styles.featureDesc}>See your recent checks on this phone</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xl },

  hero: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  heroIcon: { fontSize: 44, marginBottom: spacing.sm },
  heroTitle: { color: colors.text, fontSize: 24, fontWeight: '700' },
  heroSub: { color: colors.textMuted, fontSize: 14, marginTop: spacing.xs, textAlign: 'center' },

  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0D9488',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    elevation: 6,
    shadowColor: '#7C3AED',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  chatIconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  chatText: { flex: 1 },
  chatTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  chatSub: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 3 },
  chatArrow: { color: '#fff', fontSize: 28, marginLeft: spacing.sm },

  sectionTitle: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.md,
  },

  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.lg,
  },
  icon: { fontSize: 22 },
  featureText: { flex: 1 },
  featureTitle: { color: colors.text, fontSize: 17, fontWeight: '600' },
  featureDesc: { color: colors.textMuted, fontSize: 13, marginTop: 3 },
  arrow: { color: colors.textDim, fontSize: 28, marginLeft: spacing.sm },
});