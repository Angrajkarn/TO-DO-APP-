import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/axios';

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    login: (data: any) => Promise<void>;
    register: (data: any) => Promise<void>;
    logout: () => Promise<void>;
    checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,

    login: async (data) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/login', data);
            const { token, user } = response.data;
            await AsyncStorage.setItem('token', token);
            set({ token, user, isLoading: false });
        } catch (error: any) {
            set({ error: error.response?.data?.message || 'Login failed', isLoading: false });
            throw error;
        }
    },

    register: async (data) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/auth/register', data);
            const { token } = response.data;
            await AsyncStorage.setItem('token', token);
            // After register, we might want to auto-login or just set token. 
            // The backend register returns token but maybe not user details depending on implementation.
            // Let's assume we need to login or decode token. For now, just set token.
            set({ token, isLoading: false });
        } catch (error: any) {
            set({ error: error.response?.data?.message || 'Registration failed', isLoading: false });
            throw error;
        }
    },

    logout: async () => {
        await AsyncStorage.removeItem('token');
        set({ user: null, token: null });
    },

    checkAuth: async () => {
        set({ isLoading: true });
        try {
            const token = await AsyncStorage.getItem('token');
            if (token) {
                // Optionally verify token with backend or decode it
                set({ token });
            }
        } catch (error) {
            console.error('Auth check failed', error);
        } finally {
            set({ isLoading: false });
        }
    },
}));
