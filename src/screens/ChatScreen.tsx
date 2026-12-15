import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { askAssistant } from '../api';
import { addHistory } from '../history';
import { colors, radius, spacing } from '../theme';

type Message = { id: string; role: 'user' | 'assistant'; text: string; truncated?: boolean };

// Turns **bold**, ## headings and "- " bullets into readable text (no raw symbols)
function formatLine(line: string, index: number) {
  const trimmed = line.trim();
  if (trimmed === '') return <View key={index} style={{ height: 6 }} />;
  if (/^-{3,}$/.test(trimmed)) return null;

  let content = trimmed;
  let style: any = styles.bubbleText;

  if (/^#{1,6}\s/.test(trimmed)) {
    content = trimmed.replace(/^#{1,6}\s/, '');
    style = styles.heading;
  } else if (/^[-*•]\s/.test(trimmed)) {
    content = '•  ' + trimmed.replace(/^[-*•]\s/, '');
  }

  const parts = content.split(/\*\*(.+?)\*\*/g);
  return (
    <Text key={index} style={style} selectable>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={{ fontWeight: '700', color: colors.text }}>{part}</Text>
        ) : (
          part
        )
      )}
    </Text>
  );
}

export default function ChatScreen() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const listRef = useRef<FlatList<Message>>(null);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    // Earlier messages are sent to the AI so it understands follow-up questions
    const history = messages.map(m => ({ role: m.role, content: m.text }));

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    let botMsg: Message = {
      id: Date.now().toString() + 'a',
      role: 'assistant',
      text: 'Could not reach the server. Check your internet connection and try again.',
    };

    try {
      const data = await askAssistant(text, history);
      if (data.reply) {
        botMsg = {
          id: Date.now().toString() + 'a',
          role: 'assistant',
          text: String(data.reply),
          truncated: !!data.truncated,
        };
        await addHistory({
          feature: 'Security Assistant',
          input: text.slice(0, 120),
          result: String(data.reply).slice(0, 200),
        });
      } else {
        botMsg = {
          id: Date.now().toString() + 'a',
          role: 'assistant',
          text: data.error ?? 'No response from the assistant.',
        };
      }
    } catch {
      // keep the default error message set above
    }

    setMessages(prev => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
                {isUser ? (
                  <Text style={styles.bubbleText} selectable>{item.text}</Text>
                ) : (
                  item.text.split('\n').map((line, i) => formatLine(line, i))
                )}
                {item.truncated && (
                  <Text style={styles.truncNote}>
                    The answer was cut off. Type "continue" to get the rest.
                  </Text>
                )}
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
    </KeyboardAvoidingView>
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
  botBubble: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  bubbleText: { color: colors.text, fontSize: 15, lineHeight: 22 },
  heading: { color: colors.primary, fontSize: 16, fontWeight: '700', marginTop: 4, lineHeight: 22 },
  truncNote: { color: colors.warning, fontSize: 12, marginTop: spacing.sm, fontStyle: 'italic' },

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