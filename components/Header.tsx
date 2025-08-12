// ---------------------------- components/Header.tsx ------------------------
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../lib/colors';

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <LinearGradient colors={[ '#0B1220', '#122542', '#0B1220' ]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 64,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'KriyaSerif-Bold',
    fontSize: 28,
    color: colors.text,
  },
  subtitle: {
    marginTop: 6,
    fontFamily: 'KriyaSerif',
    fontSize: 16,
    color: colors.sub,
  },
});