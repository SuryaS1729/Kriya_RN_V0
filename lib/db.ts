import * as SQLite from 'expo-sqlite';
import { Task } from './types';

// Synchronous API keeps things simple
const db = SQLite.openDatabaseSync('kriya.db');

// Initialize table if needed
export function initDb() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );
  `);
}

export function getAllTasks(): Task[] {
  const rows = db.getAllSync<Task>('SELECT * FROM tasks ORDER BY id DESC');
  return rows ?? [];
}

export function insertTask(title: string) {
  const now = Date.now();
  db.runSync('INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)', [title.trim(), now]);
}

export function toggleTask(id: number, completed: number) {
  const next = completed ? 0 : 1;
  db.runSync('UPDATE tasks SET completed = ? WHERE id = ?', [next, id]);
}

export function removeTask(id: number) {
  db.runSync('DELETE FROM tasks WHERE id = ?', [id]);
}