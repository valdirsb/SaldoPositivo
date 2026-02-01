import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { User, LoginCredentials, RegisterData, AuthResponse } from '@/types';
import api from '@/services/api';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));

  const isAuthenticated = computed(() => !!token.value);

  const login = async (credentials: LoginCredentials): Promise<void> => {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    token.value = response.data.token;
    user.value = response.data.user;
    localStorage.setItem('token', response.data.token);
  };

  const register = async (data: RegisterData): Promise<void> => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    token.value = response.data.token;
    user.value = response.data.user;
    localStorage.setItem('token', response.data.token);
  };

  const logout = (): void => {
    token.value = null;
    user.value = null;
    localStorage.removeItem('token');
  };

  const fetchUser = async (): Promise<void> => {
    if (!token.value) return;
    try {
      const response = await api.get<User>('/auth/me');
      user.value = response.data;
    } catch (error) {
      logout();
    }
  };

  // Carregar usuário ao iniciar se tiver token
  if (token.value) {
    fetchUser();
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser,
  };
});
