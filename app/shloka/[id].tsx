
// ----------------------------- app/shloka/[id].tsx -------------------------
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../lib/colors';
import { getShlokaById } from '../../lib/shloka';

export default function ShlokaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = getShlokaById(Number(id));
  if (!s) return null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.close} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
        <Text style={styles.meta}>Adhyaya {s.chapter}, Shloka {s.verse}</Text>
        <Text style={styles.sa}>{s.sa}</Text>
        <Text style={styles.section}>Translation</Text>
        <Text style={styles.en}>{s.en}</Text>
        <Text style={styles.section}>Commentary</Text>
        <Text style={styles.commentary}>{s.commentary}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: { paddingTop: 54, paddingHorizontal: 16, paddingBottom: 6 },
  close: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#1A2740' },
  meta: { fontFamily: 'KriyaSerif', color: colors.sub, marginBottom: 10, fontSize: 14 },
  sa: { fontFamily: 'KriyaDeva', color: colors.text, fontSize: 22, lineHeight: 34, marginBottom: 16 },
  section: { fontFamily: 'KriyaSerif-Bold', color: colors.text, marginTop: 14, marginBottom: 8, fontSize: 18 },
  en: { fontFamily: 'KriyaSerif', color: colors.text, fontSize: 16, lineHeight: 24 },
  commentary: { fontFamily: 'KriyaSerif', color: colors.text, fontSize: 16, lineHeight: 26, opacity: 0.95 },
});