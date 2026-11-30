import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, radius, spacing } from '../theme';

const TIPS = [
  { icon: '🔐', text: 'Use a different password for every account.' },
  { icon: '📲', text: 'Turn on two-factor authentication (2FA) wherever you can.' },
  { icon: '🔄', text: 'Keep your phone and apps updated.' },
  { icon: '🌐', text: 'Avoid banking or logging in on public Wi-Fi without a VPN.' },
  { icon: '👀', text: 'Check the sender and link before you click, even if a message looks real.' },
];

const QUESTIONS = [
  {
    question: 'A message says "Your account will be closed in 2 hours. Verify now." What is this?',
    options: ['A normal update', 'A common phishing tactic', 'A bank security test'],
    answer: 1,
    explanation: 'Urgent deadlines are used to rush people into clicking without thinking.',
  },
  {
    question: 'Which password is the strongest?',
    options: ['password123', 'Rahim1990', 'T7#mQ2!vLpx9'],
    answer: 2,
    explanation: 'Long, random passwords with mixed characters are hardest to guess.',
  },
  {
    question: 'Someone calls and asks for your OTP code. What should you do?',
    options: ['Share it to help them', 'Never share it, hang up', 'Share only the last 3 digits'],
    answer: 1,
    explanation: 'OTP codes are secret. No real company or bank will ask you for one.',
  },
];

export default function TipsQuizScreen() {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[qIndex];

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === current.answer) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (qIndex + 1 < QUESTIONS.length) {
      setQIndex(qIndex + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.sectionTitle}>Safety Tips</Text>
      {TIPS.map(tip => (
        <View key={tip.text} style={styles.tipCard}>
          <Text style={styles.tipIcon}>{tip.icon}</Text>
          <Text style={styles.tipText}>{tip.text}</Text>
        </View>
      ))}

      <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>Quick Quiz</Text>

      {!finished ? (
        <View style={styles.quizCard}>
          <Text style={styles.progress}>Question {qIndex + 1} of {QUESTIONS.length}</Text>
          <Text style={styles.question}>{current.question}</Text>

          {current.options.map((opt, i) => {
            const isCorrect = i === current.answer;
            const isChosen = i === selected;
            let optionStyle: any = styles.option;
            if (selected !== null && isCorrect) optionStyle = [styles.option, styles.optionCorrect];
            else if (isChosen && !isCorrect) optionStyle = [styles.option, styles.optionWrong];

            return (
              <TouchableOpacity
                key={opt}
                style={optionStyle}
                onPress={() => handleSelect(i)}
                activeOpacity={0.8}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            );
          })}

          {selected !== null && (
            <View style={styles.explainBox}>
              <Text style={styles.explainText}>{current.explanation}</Text>
              <TouchableOpacity style={styles.nextButton} onPress={handleNext} activeOpacity={0.85}>
                <Text style={styles.nextText}>
                  {qIndex + 1 < QUESTIONS.length ? 'Next question' : 'See my score'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      ) : (
        <View style={styles.quizCard}>
          <Text style={styles.scoreText}>You scored {score} out of {QUESTIONS.length}</Text>
          <Text style={styles.explainText}>
            {score === QUESTIONS.length ? 'Excellent! You know your basics well.' : 'Keep practising. Review the tips above.'}
          </Text>
          <TouchableOpacity style={styles.nextButton} onPress={restart} activeOpacity={0.85}>
            <Text style={styles.nextText}>Try again</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  sectionTitle: { color: colors.textDim, fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: spacing.md },

  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  tipIcon: { fontSize: 22, marginRight: spacing.md },
  tipText: { flex: 1, color: colors.text, fontSize: 14, lineHeight: 20 },

  quizCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
  },
  progress: { color: colors.primary, fontSize: 13, fontWeight: '600', marginBottom: spacing.sm },
  question: { color: colors.text, fontSize: 16, fontWeight: '600', lineHeight: 22, marginBottom: spacing.lg },
  option: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  optionCorrect: { borderColor: colors.success, backgroundColor: colors.success + '22' },
  optionWrong: { borderColor: colors.danger, backgroundColor: colors.danger + '22' },
  optionText: { color: colors.text, fontSize: 15 },

  explainBox: { marginTop: spacing.md },
  explainText: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginBottom: spacing.md },
  nextButton: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
  },
  nextText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  scoreText: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: spacing.md },
});