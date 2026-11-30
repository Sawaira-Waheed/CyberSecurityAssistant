import React, { useRef, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { askAssistant } from '../api';
import { addHistory } from '../history';
import { colors, radius, spacing } from '../theme';

type Message = { id: string; role: 'user' | 'assistant'; text: string };

export default function ChatScreen() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const listRef = useRef<FlatList<Message>>(null);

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
      reply = data.reply ?? data.error ?? 'No response from the assistant.';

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
      { id: Date.now().toString() + 'a', role: 'assistant', text: String(reply) },
    ]);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={m => m.id}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListEmptyComponent={
          <Text style={styles.empty}>Ask a security question, like "How do I set up 2FA?"</Text>
        }
        renderItem={({ item }) => {
          const isUser = item.role === 'user';
          return (
            <View style={[styles.row, isUser ? styles.rowRight : styles.rowLeft]}>
              <View style={[styles.bubble, isUser ? styles.userBubble : styles.botBubble]}>
                <Text style={styles.bubbleText} selectable>
                  {item.text}
                </Text>
              </View>
            </View>
          );
        }}
      />

      {loading && <Text style={styles.typing}>Assistant is typing...</Text>}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type your question"
          placeholderTextColor={colors.textDim}
          maxLength={1000}
          multiline
        />
        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
          disabled={loading}
          activeOpacity={0.85}
        >
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.disclaimer}>AI answers can be wrong. Verify important advice.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.md },
  listContent: { paddingBottom: spacing.md, flexGrow: 1 },
  empty: { color: colors.textDim, textAlign: 'center', marginTop: 40 },

  row: { width: '100%', flexDirection: 'row', marginVertical: spacing.xs },
  rowRight: { justifyContent: 'flex-end' },
  rowLeft: { justifyContent: 'flex-start' },

  bubble: {
    maxWidth: '85%',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  userBubble: { backgroundColor: colors.primaryDark },
  botBubble: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bubbleText: { color: colors.text, fontSize: 15, lineHeight: 22, flexShrink: 1 },

  typing: { color: colors.textDim, marginVertical: 4, marginLeft: spacing.sm },

  inputRow: { flexDirection: 'row', alignItems: 'flex-end', marginTop: spacing.sm },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    color: colors.text,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 15,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: colors.primaryDark,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginLeft: spacing.sm,
  },
  sendText: { color: '#fff', fontWeight: '700' },

  disclaimer: { color: colors.textDim, fontSize: 12, textAlign: 'center', marginTop: spacing.sm },
});