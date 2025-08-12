export type Task = {
  id: number;
  title: string;
  completed: number; // 0/1 for SQLite
  created_at: number; // epoch ms
};

export type Shloka = {
  id: number;
  chapter: number;
  verse: number;
  sa: string; // Sanskrit
  en: string; // English translation (short)
  commentary: string; // long
};