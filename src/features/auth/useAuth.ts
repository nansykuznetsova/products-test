import { useCallback } from 'react';

import { useMutation } from '@tanstack/react-query';
import type { AxiosError } from 'axios';

import { useAuthStore, type UserData } from '@/features';
import { authService } from '@/shared/api';

interface LoginCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

type LoginError = AxiosError<{
  message?: string;
}>;

export function useAuth() {
  const { user, isAuthenticated, setUser, clearUser } = useAuthStore();

  const loginMutation = useMutation<
    Awaited<ReturnType<typeof authService.login>>,
    LoginError,
    LoginCredentials
  >({
    mutationFn: async ({ username, password }) => {
      return await authService.login(username, password);
    },

    onSuccess: (data, variables) => {
      const userData: UserData = {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName
      };

      setUser(userData, variables.rememberMe);
    }
  });

  const refreshTokenMutation = useMutation<
    Awaited<ReturnType<typeof authService.refreshToken>>,
    LoginError
  >({
    mutationFn: () => authService.refreshToken(),
    onSuccess: () => {
      console.log('Token refreshed');
    },
    onError: () => {
      clearUser();
    }
  });

  const login = useCallback(
    (username: string, password: string, rememberMe = false) =>
      loginMutation.mutateAsync({ username, password, rememberMe }),
    [loginMutation]
  );

  const logout = useCallback(() => {
    clearUser();
  }, [clearUser]);

  const error =
    loginMutation.error?.response?.data?.message ??
    loginMutation.error?.message ??
    null;

  return {
    user,
    isAuthenticated,
    login,
    logout,
    isLoading: loginMutation.isPending,
    error,
    refreshToken: refreshTokenMutation.mutateAsync
  };
}
