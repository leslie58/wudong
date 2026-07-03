import { create } from 'zustand';

export interface AdminUser {
  id: number;
  username: string;
  real_name: string;
  phone: string;
  avatar_url?: string;
  is_super_admin: number;
  role_name: string;
  permissions: string[];
}

interface AuthState {
  token: string | null;
  user: AdminUser | null;
  isLoggedIn: boolean;
  login: (token: string, user: AdminUser) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem('token'),
  user: JSON.parse(localStorage.getItem('admin_user') || 'null'),
  isLoggedIn: !!localStorage.getItem('token'),

  login: (token: string, user: AdminUser) => {
    localStorage.setItem('token', token);
    localStorage.setItem('admin_user', JSON.stringify(user));
    set({ token, user, isLoggedIn: true });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin_user');
    set({ token: null, user: null, isLoggedIn: false });
  },

  hasPermission: (permission: string) => {
    const user = get().user;
    if (!user) return false;
    if (user.is_super_admin) return true;
    return user.permissions.includes(permission) || user.permissions.includes('*');
  },
}));
