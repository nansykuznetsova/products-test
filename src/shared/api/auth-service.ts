import { authApi } from '@/shared/api';

import { tokenStorage } from './token-storage';

export const authService = {
  lastTokens: null as { accessToken: string; refreshToken: string } | null,

  async login(username: string, password: string) {
    const data = await authApi.login({ username, password });
    this.lastTokens = {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken
    };
    return data;
  },

  async refreshToken() {
    const data = await authApi.refreshToken();
    this.lastTokens = {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken
    };
    return data;
  },

  async getMe() {
    return authApi.getMe();
  },

  logout() {
    tokenStorage.clear();
    this.lastTokens = null;
    window.location.href = '/login';
  }
};
