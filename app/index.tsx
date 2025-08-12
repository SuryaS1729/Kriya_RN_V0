import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Header } from "../components/Header";
import { TaskItem } from '../components/TaskItem';
import { colors } from '../lib/colors';
import { getAllTasks, initDb, toggleTask } from '../lib/db';
import { todaysShloka } from '../lib/shloka';
import type { Task } from '../lib/types';

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const shloka = todaysShloka();

  useEffect(() => {
    initDb();
    setTasks(getAllTasks());
    // const sub = router.addListener('focus', () => setTasks(getAllTasks()));
    // return () => sub.remove();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={tasks}
        keyExtractor={(t) => String(t.id)}
        ListHeaderComponent={
          <View>
            <Header title="kriya" subtitle="free • offline • no signup • open-source" />
            <View style={styles.card}>
              <Text style={styles.meta}>Adhyaya {shloka.chapter}, Shloka {shloka.verse}</Text>
              <Text style={styles.sa} numberOfLines={3}>{shloka.sa}</Text>
              <Text style={styles.en} numberOfLines={3}>{shloka.en}</Text>
              <Link href={{ pathname: '/shloka/[id]', params: { id: String(shloka.id) } }} style={styles.link}>Open →</Link>
            </View>
            <Text style={styles.section}>Today</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={(t) => { toggleTask(t.id, t.completed); setTasks(getAllTasks()); }}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#111A2A' }} />}
        ListFooterComponent={
          <Link href="/add-task" style={styles.add}>➜  Add a task…</Link>
        }
        contentContainerStyle={{ paddingBottom: 32 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 18,
  },
  meta: {
    fontFamily: 'KriyaSerif',
    color: colors.sub,
    marginBottom: 8,
    fontSize: 14,
  },
  sa: {
    fontFamily: 'KriyaDeva',
    fontSize: 18,
    lineHeight: 28,
    color: colors.text,
    marginBottom: 8,
  },
  en: {
    fontFamily: 'KriyaSerif',
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
    opacity: 0.9,
  },
  link: {
    marginTop: 12,
    alignSelf: 'flex-start',
    fontFamily: 'KriyaSerif-Bold',
    color: colors.accent,
    fontSize: 16,
  },
  section: {
    marginTop: 6,
    marginHorizontal: 16,
    fontFamily: 'KriyaSerif-Bold',
    color: colors.text,
    fontSize: 22,
  },
  add: {
    marginTop: 8,
    marginHorizontal: 16,
    fontFamily: 'KriyaSerif',
    fontSize: 18,
    color: colors.sub,
    paddingVertical: 16,
  },
});