import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { checkPassword } from '../api';
import { addHistory } from '../history';

export default function PasswordScreen() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!password) {
  setError('Please enter a password first.');
  return;
}
    setLoading(true);
    setCount(null);
    setError('');
    try {
            const found = await checkPassword(password);
      setCount(found);
      await addHistory({
        feature: 'Password Check',
        input: 'Password checked (not saved)',
        result: found === 0
          ? 'Not found in known breaches'
          : `Found in data breaches, seen ${found.toLocaleString()} times`,
      });
    } catch {
      setError('Could not check the password. Check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter a password to check</Text>
      <TextInput
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="Password"
        placeholderTextColor="#64748b"
      />
      <Text style={styles.privacy}>
        Your password never leaves the phone. Only a partial hash is sent.
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleCheck} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Checking...' : 'Check Password'}</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator color="#38bdf8" style={{ marginTop: 20 }} />}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      {count !== null && count === 0 && (
        <View style={[styles.resultBox, { borderColor: '#22c55e' }]}>
          <Text style={[styles.resultTitle, { color: '#22c55e' }]}>Not found in known breaches</Text>
          <Text style={styles.resultNote}>Still use a long, unique password for each account.</Text>
        </View>
      )}

      {count !== null && count > 0 && (
        <View style={[styles.resultBox, { borderColor: '#ef4444' }]}>
          <Text style={[styles.resultTitle, { color: '#ef4444' }]}>Found in data breaches</Text>
          <Text style={styles.resultNote}>
            Seen {count.toLocaleString()} times. Change it on every account where you use it.
          </Text>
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
    marginBottom: 8,
  },
  privacy: { color: '#64748b', fontSize: 13, marginBottom: 12 },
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