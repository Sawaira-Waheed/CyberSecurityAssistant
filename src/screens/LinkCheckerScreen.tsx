import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { checkUrl } from '../api';
import { addHistory } from '../history';

export default function LinkCheckerScreen() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async () => {
    if (!url.trim()) {
  setResult({ error: 'Please paste a link first.' });
  return;
}
    setLoading(true);
    setResult(null);
    try {
      const data = await checkUrl(url.trim());
            setResult(data);
      if (!data.error) {
        await addHistory({
          feature: 'Link Checker',
          input: url.trim(),
          result: data.safe
            ? 'No known threats found'
            : `Flagged: ${(data.threats ?? []).join(', ')}`,
        });
      }
    } catch {
      setResult({ error: 'Could not reach the server. Check that the backend is running.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Paste a link</Text>
      <TextInput
        style={styles.input}
        value={url}
        onChangeText={setUrl}
        placeholder="https://example.com"
        placeholderTextColor="#64748b"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
      />
      <TouchableOpacity style={styles.button} onPress={handleCheck} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Checking...' : 'Check Link'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator color="#38bdf8" style={{ marginTop: 20 }} />}

      {result?.error && <Text style={styles.error}>{result.error}</Text>}

      {result && !result.error && result.safe === true && (
        <View style={[styles.resultBox, { borderColor: '#22c55e' }]}>
          <Text style={[styles.resultTitle, { color: '#22c55e' }]}>No known threats found</Text>
          <Text style={styles.resultNote}>
            This does not guarantee the link is safe. Stay cautious.
          </Text>
        </View>
      )}

      {result && !result.error && result.safe === false && (
        <View style={[styles.resultBox, { borderColor: '#ef4444' }]}>
          <Text style={[styles.resultTitle, { color: '#ef4444' }]}>Flagged as dangerous</Text>
          {result.threats?.map((t: string) => (
            <Text key={t} style={styles.resultNote}>
              • {t.replace(/_/g, ' ').toLowerCase()}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 20 },
  label: { color: '#f8fafc', fontSize: 16, marginBottom: 8 },
  input: {
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  button: { backgroundColor: '#0D9488', borderRadius: 10, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  error: { color: '#fca5a5', marginTop: 20 },
  resultBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    backgroundColor: '#1e293b',
  },
  resultTitle: { fontSize: 17, fontWeight: '600', marginBottom: 6 },
  resultNote: { color: '#cbd5e1', marginTop: 4 },
});