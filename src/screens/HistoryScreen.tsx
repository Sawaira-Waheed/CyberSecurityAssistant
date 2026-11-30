import React, { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory, clearHistory, HistoryItem } from '../history';
import { colors, radius, spacing } from '../theme';

export default function HistoryScreen() {
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [confirming, setConfirming] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getHistory().then(setItems);
      setConfirming(false);
    }, [])
  );

  const handleClear = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    await clearHistory();
    setItems([]);
    setConfirming(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing.xl }}>
      {items.length === 0 ? (
        <Text style={styles.empty}>No history yet. Use any feature and your searches will appear here.</Text>
      ) : (
        <>
          {items.map(item => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardTop}>
                <Text style={styles.feature}>{item.feature}</Text>
                <Text style={styles.time}>{new Date(item.time).toLocaleString()}</Text>
              </View>
              <Text style={styles.input} numberOfLines={2}>{item.input}</Text>
              <Text style={styles.result} numberOfLines={3}>{item.result}</Text>
            </View>
          ))}

          {confirming ? (
            <View style={styles.confirmBox}>
              <Text style={styles.confirmText}>Delete all history on this phone?</Text>
              <View style={styles.confirmRow}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setConfirming(false)} activeOpacity={0.85}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteButton} onPress={handleClear} activeOpacity={0.85}>
                  <Text style={styles.deleteText}>Yes, delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity style={styles.clearButton} onPress={handleClear} activeOpacity={0.85}>
              <Text style={styles.clearText}>Clear History</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  empty: { color: colors.textMuted, fontSize: 15, textAlign: 'center', marginTop: spacing.xl, lineHeight: 22 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  feature: { color: colors.primary, fontSize: 13, fontWeight: '700' },
  time: { color: colors.textDim, fontSize: 11 },
  input: { color: colors.text, fontSize: 14, fontWeight: '600' },
  result: { color: colors.textMuted, fontSize: 13, marginTop: spacing.xs, lineHeight: 19 },

  clearButton: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  clearText: { color: colors.danger, fontWeight: '700', fontSize: 15 },

  confirmBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  confirmText: { color: colors.text, fontSize: 15, fontWeight: '600', textAlign: 'center', marginBottom: spacing.md },
  confirmRow: { flexDirection: 'row' },
  cancelButton: {
    flex: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  cancelText: { color: colors.textMuted, fontWeight: '600' },
  deleteButton: {
    flex: 1,
    backgroundColor: colors.danger,
    borderRadius: radius.sm,
    padding: spacing.md,
    alignItems: 'center',
  },
  deleteText: { color: '#fff', fontWeight: '700' },
});