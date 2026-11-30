import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What do you want to check?</Text>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('LinkChecker')}>
        <Text style={styles.cardTitle}>Link Checker</Text>
        <Text style={styles.cardDesc}>Check if a URL is known to be dangerous</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Password')}>
        <Text style={styles.cardTitle}>Password Check</Text>
        <Text style={styles.cardDesc}>See if a password appeared in data breaches</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Chat')}>
        <Text style={styles.cardTitle}>Security Assistant</Text>
        <Text style={styles.cardDesc}>Ask any cybersecurity question</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 20 },
  heading: { color: '#f8fafc', fontSize: 22, fontWeight: '600', marginBottom: 20 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 18, marginBottom: 14 },
  cardTitle: { color: '#38bdf8', fontSize: 18, fontWeight: '600' },
  cardDesc: { color: '#94a3b8', marginTop: 4 },
});