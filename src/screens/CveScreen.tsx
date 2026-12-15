import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { lookupCve } from '../api';
import { colors, radius, spacing } from '../theme';
import { addHistory } from '../history';

export default function CveScreen() {
  const [cveId, setCveId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleLookup = async () => {
    if (!cveId.trim()) {
  setResult({ error: 'Please enter a CVE ID first, like CVE-2021-44228.' });
  return;
}
    setLoading(true);
    setResult(null);
    try {
            const data = await lookupCve(cveId.trim());
      setResult(data);
      if (!data.error) {
        await addHistory({
          feature: 'CVE Lookup',
          input: data.id,
          result: `${data.severity}${data.score !== null ? ` (score ${data.score})` : ''}: ${data.description}`.slice(0, 200),
        });
      }
    } catch {
      setResult({ error: 'Could not reach the server. Check that the backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  const severityColor = (sev: string) => {
    const s = sev.toUpperCase();
    if (s === 'CRITICAL' || s === 'HIGH') return colors.danger;
    if (s === 'MEDIUM') return colors.warning;
    if (s === 'LOW') return colors.success;
    return colors.textMuted;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      <Text style={styles.label}>Enter a CVE ID</Text>
      <TextInput
        style={styles.input}
        value={cveId}
        onChangeText={setCveId}
        placeholder="CVE-2021-44228"
        placeholderTextColor={colors.textDim}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.button} onPress={handleLookup} disabled={loading} activeOpacity={0.85}>
        <Text style={styles.buttonText}>{loading ? 'Looking up...' : 'Look Up'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />}
      {result?.error && <Text style={styles.error}>{result.error}</Text>}

      {result && !result.error && (
        <View style={[styles.resultBox, { borderColor: severityColor(result.severity ?? '') }]}>
          <Text style={styles.cveId}>{result.id}</Text>
          <Text style={[styles.severity, { color: severityColor(result.severity ?? '') }]}>
            {result.severity}{result.score !== null ? `  (score ${result.score})` : ''}
          </Text>
          <Text style={styles.description}>{result.description}</Text>
          {result.published && <Text style={styles.meta}>Published: {result.published.slice(0, 10)}</Text>}
        </View>
      )}

      <Text style={styles.disclaimer}>Data from the NIST National Vulnerability Database.</Text>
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
    padding: spacing.xl,
    marginTop: spacing.xl,
  },
  cveId: { color: colors.text, fontSize: 18, fontWeight: '700' },
  severity: { fontSize: 15, fontWeight: '700', marginTop: spacing.xs },
  description: { color: colors.textMuted, fontSize: 14, lineHeight: 21, marginTop: spacing.md },
  meta: { color: colors.textDim, fontSize: 12, marginTop: spacing.md },
  disclaimer: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: spacing.xl },
});