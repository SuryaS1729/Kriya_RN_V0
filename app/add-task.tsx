import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors } from '../lib/colors';
import { insertTask } from '../lib/db';

export default function AddTask() {
  const [text, setText] = useState('');
  const ref = useRef<TextInput>(null);

  useEffect(() => { ref.current?.focus(); }, []);

  function save() {
    const t = text.trim();
    if (!t) return;
    insertTask(t);
    Keyboard.dismiss();
    router.back();
  }

  return (
    <KeyboardAvoidingView behavior={Platform.select({ ios: 'padding', android: undefined })} style={styles.container}>
      <Pressable style={{ flex: 1 }} onPress={() => router.back()} />
      <View style={styles.entry}>
        <Pressable onPress={save} style={styles.go} android_ripple={{ color: '#2B3546' }}>
          {/* → */}
        </Pressable>
        <TextInput
          ref={ref}
          value={text}
          onChangeText={setText}
          onSubmitEditing={save}
          placeholder="Add a task…"
          placeholderTextColor="#9AA3B2"
          style={styles.input}
          returnKeyType="done"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  entry: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: '#0E1726', padding: 16,
    borderTopLeftRadius: 20, borderTopRightRadius: 20,
  },
  go: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1A2740' },
  input: {
    flex: 1,
    fontFamily: 'KriyaSerif',
    color: colors.text,
    fontSize: 18,
    paddingVertical: 10,
  },
});
