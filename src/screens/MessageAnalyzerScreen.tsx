import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { analyzeMessage } from '../api';
import { colors, radius, spacing } from '../theme';
import { addHistory } from '../history';

export default function MessageAnalyzerScreen() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (message.trim().length === 0) {
  setError('Please paste a message first.');
  return;
}
if (message.trim().length < 5) {
  setError('The message is too short to analyze.');
  return;
}
    setLoading(true);
    setResult('');
    setError('');
    try {
      const data = await analyzeMessage(message.trim());
            if (data.error) {
        setError(data.error);
      } else {
        setResult(data.reply);
        await addHistory({
          feature: 'Scam Analyzer',
          input: message.trim().slice(0, 120),
          result: String(data.reply).split('\n')[0],
        });
      }
    } catch {
      setError('Could not reach the server. Check that the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.label}>Paste the suspicious message</Text>
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        placeholder="Paste an SMS, email or WhatsApp message here"
        placeholderTextColor={colors.textDim}
        multiline
        maxLength={2000}
      />

      <TouchableOpacity style={styles.button} onPress={handleAnalyze} disabled={loading} activeOpacity={0.85}>
        <Text style={styles.buttonText}>{loading ? 'Analyzing...' : 'Analyze Message'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />}

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {result !== '' && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Analysis</Text>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      )}

      <Text style={styles.disclaimer}>AI can make mistakes. If unsure, contact the company directly using official channels.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  label: { color: colors.text, fontSize: 16, fontWeight: '600', marginBottom: spacing.sm },
  input: {
    backgroundColor: colors.surface,
    color: colors.text,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    fontSize: 15,
    minHeight: 130,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  error: { color: '#FCA5A5', marginTop: spacing.xl },
  resultBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent,
    padding: spacing.lg,
    marginTop: spacing.xl,
  },
  resultTitle: { color: colors.accent, fontSize: 17, fontWeight: '700', marginBottom: spacing.sm },
  resultText: { color: colors.text, fontSize: 15, lineHeight: 22 },
  disclaimer: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: spacing.xl },
});