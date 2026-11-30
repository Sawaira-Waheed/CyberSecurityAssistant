import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { askAssistant } from '../api';
import { addHistory } from '../history';

type Message = { id: string; role: 'user' | 'assistant'; text: string };

export default function ChatScreen() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    let reply: string;
    try {
      const data = await askAssistant(text);
            if (data.reply) {
        await addHistory({
          feature: 'Security Assistant',
          input: text.slice(0, 120),
          result: String(data.reply).slice(0, 200),
        });
      }
    } catch {
      reply = 'Could not reach the server. Check that the backend is running.';
    }

    setMessages(prev => [
      ...prev,
      { id: Date.now().toString() + 'a', role: 'assistant', text: reply },
    ]);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={m => m.id}
        contentContainerStyle={{ paddingBottom: 10 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Ask a security question, like "How do I set up 2FA?"</Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.userBubble : styles.botBubble]}>
            <Text style={styles.bubbleText}>{item.text}</Text>
          </View>
        )}
      />

      {loading && <Text style={styles.typing}>Assistant is typing...</Text>}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your question"
          placeholderTextColor="#64748b"
          maxLength={1000}
          multiline
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={loading}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.disclaimer}>AI answers can be wrong. Verify important advice.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 12 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 40 },
  bubble: { padding: 12, borderRadius: 12, marginVertical: 5, maxWidth: '85%' },
  userBubble: { backgroundColor: '#0D9488', alignSelf: 'flex-end' },
  botBubble: { backgroundColor: '#1e293b', alignSelf: 'flex-start' },
  bubbleText: { color: '#f8fafc', fontSize: 15 },
  typing: { color: '#64748b', marginVertical: 4 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: 8 },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    maxHeight: 120,
  },
  sendButton: { backgroundColor: '#0D9488', borderRadius: 10, padding: 14, marginLeft: 8 },
  sendText: { color: '#fff', fontWeight: '600' },
  disclaimer: { color: '#64748b', fontSize: 12, textAlign: 'center', marginTop: 6 },
});