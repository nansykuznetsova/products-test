import { create } from 'zustand';

import { authService } from '@/shared/api';
import { tokenStorage } from '@/shared/api/token-storage';

export interface UserData {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthState {
  user: UserData | null;
  isAuthenticated: boolean;
  setUser: (user: UserData, rememberMe?: boolean) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setUser: (user, rememberMe = false) => {
    set({ user, isAuthenticated: true });
    // Сохраняем токены только если Remember Me
    if (rememberMe && authService.lastTokens) {
      tokenStorage.setTokens(
        authService.lastTokens.accessToken,
        authService.lastTokens.refreshToken
      );
    }
  },
  clearUser: () => {
    authService.logout();
    set({ user: null, isAuthenticated: false });
  }
}));
