import { create } from 'zustand';
import api from '../api/axios';

const saved = JSON.parse(localStorage.getItem('auth') || 'null');

export const useAuthStore = create((set, get) => ({
  user: saved?.user || null,
  token: saved?.token || null,
  isAdmin: () => get().user?.role === 'admin',
  login: (user, token) => {
    localStorage.setItem('auth', JSON.stringify({ user, token }));
    set({ user, token });
  },
  logout: () => {
    localStorage.removeItem('auth');
    set({ user: null, token: null });
  },
  refreshMe: async () => {
    const { data } = await api.get('/auth/me');
    const token = get().token;
    localStorage.setItem('auth', JSON.stringify({ user: data.user, token }));
    set({ user: data.user });
  },
}));

