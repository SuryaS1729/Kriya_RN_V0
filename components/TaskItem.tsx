// ---------------------------- components/TaskItem.tsx ----------------------
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../lib/colors';
import type { Task } from '../lib/types';

export function TaskItem({ task, onToggle }: { task: Task; onToggle: (task: Task) => void }) {
  return (
    <Pressable onPress={() => onToggle(task)} style={styles.row} android_ripple={{ color: '#2B3546' }}>
      <View style={[styles.checkbox, task.completed ? styles.checkboxOn : styles.checkboxOff]} />
      <Text
  style={[styles.title, task.completed ? styles.done : undefined]}
  numberOfLines={1}
>
  {task.title}
</Text>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
  },
  checkboxOn: { backgroundColor: colors.green },
  checkboxOff: { backgroundColor: '#B8C0CC' },
  title: {
    flex: 1,
    fontFamily: 'KriyaSerif',
    fontSize: 18,
    color: colors.text,
  },
  done: {
    opacity: 0.6,
    textDecorationLine: 'line-through',
  },
});
