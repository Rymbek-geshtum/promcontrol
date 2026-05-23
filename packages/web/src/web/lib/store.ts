import { create } from 'zustand';
import type { Lang } from './i18n';

export type Role = 'student' | 'instructor' | 'teacher' | 'admin' | 'enterprise';

interface User {
  id: string;
  name: string;
  role: Role;
  branch: string;
  title: string;
  iin: string;
  email?: string;
}

interface AppState {
  lang: Lang;
  user: User | null;
  setLang: (lang: Lang) => void;
  setUser: (user: User | null) => void;
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  lang: 'ru',
  user: null,
  setLang: (lang) => set({ lang }),
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
}));

// Mock users
export const MOCK_USERS: Record<string, { password: string; user: User }> = {
  'student': {
    password: '123',
    user: { id: 'u1', name: 'Алибеков Нурлан Серикович', role: 'student', branch: 'Алматинский филиал', title: 'Машинист электровоза', iin: '850312350012', email: 'alibekov@ktj.kz' },
  },
  'instructor': {
    password: '123',
    user: { id: 'u2', name: 'Сейткалиева Айгуль Маратовна', role: 'instructor', branch: 'Центр оценки и развития персонала железнодорожного транспорта', title: 'Менеджер курсов', iin: '780523400234', email: 'seitkaliyeva@ktj.kz' },
  },
  'teacher': {
    password: '123',
    user: { id: 'u3', name: 'Маираев Николай Михайлович', role: 'teacher', branch: 'Центр оценки и развития персонала железнодорожного транспорта', title: 'Преподаватель', iin: '651201300456', email: 'mairaev@ktj.kz' },
  },
  'admin': {
    password: '123',
    user: { id: 'u4', name: 'Кенжебаев Даурен Ерланович', role: 'admin', branch: 'Центральный аппарат', title: 'Руководитель учебного центра', iin: '720815450678', email: 'kenzhebaev@ktj.kz' },
  },
  'enterprise': {
    password: '123',
    user: { id: 'u5', name: 'Абильдин Кайрат Нурланович', role: 'enterprise', branch: 'ТОО "КТЖ Экспресс"', title: 'HR-менеджер', iin: '830421300789', email: 'abildin@ktjexpress.kz' },
  },
};
