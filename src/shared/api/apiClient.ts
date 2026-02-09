import axios from 'axios';

import { tokenStorage } from './token-storage';

export const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Добавляем accessToken в заголовок Authorization для защищённых запросов
apiClient.interceptors.request.use((config) => {
  const accessToken = tokenStorage.getAccessToken();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// API запросы для авторизации (DummyJSON: https://dummyjson.com/docs/auth)

export interface LoginCredentials {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const authApi = {
  /** Авторизация: POST /auth/login */
  async login(credentials: LoginCredentials) {
    const { data } = await apiClient.post<
      AuthTokens & {
        id: number;
        username: string;
        email: string;
        firstName: string;
        lastName: string;
      }
    >('/auth/login', {
      username: credentials.username,
      password: credentials.password,
      expiresInMins: credentials.expiresInMins ?? 30
    });
    return data;
  },

  /** Текущий пользователь по accessToken: GET /auth/me */
  async getMe() {
    const { data } = await apiClient.get('/auth/me');
    return data;
  },

  /** Обновление токенов: POST /auth/refresh */
  async refreshToken(refreshToken?: string) {
    const token = refreshToken ?? tokenStorage.getRefreshToken();
    if (!token) {
      throw new Error('No refresh token');
    }
    const { data } = await apiClient.post<AuthTokens>('/auth/refresh', {
      refreshToken: token,
      expiresInMins: 30
    });
    return data;
  }
};
