import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'search_history';
const MAX_ITEMS = 50;

export type HistoryItem = {
  id: string;
  feature: string; // e.g. "Link Checker"
  input: string;   // what the user searched (never a password)
  result: string;  // short result text
  time: string;    // ISO date and time
};

export async function getHistory(): Promise<HistoryItem[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function addHistory(item: Omit<HistoryItem, 'id' | 'time'>) {
  const list = await getHistory();
  const entry: HistoryItem = {
    ...item,
    id: Date.now().toString(),
    time: new Date().toISOString(),
  };
  const updated = [entry, ...list].slice(0, MAX_ITEMS);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}

export async function clearHistory() {
  await AsyncStorage.removeItem(KEY);
}