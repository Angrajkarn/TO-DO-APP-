import { create } from 'zustand';
import api from '../api/axios';

export interface Task {
    _id: string;
    title: string;
    description: string;
    deadline: string;
    priority: 'Low' | 'Medium' | 'High';
    isCompleted: boolean;
    createdAt: string;
}

interface TaskState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    fetchTasks: (query?: any) => Promise<void>;
    addTask: (task: any) => Promise<void>;
    updateTask: (id: string, updates: any) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
    tasks: [],
    isLoading: false,
    error: null,

    fetchTasks: async (query = {}) => {
        set({ isLoading: true, error: null });
        try {
            const params = new URLSearchParams(query).toString();
            const response = await api.get(`/tasks?${params}`);
            set({ tasks: response.data, isLoading: false });
        } catch (error: any) {
            set({ error: error.response?.data?.message || 'Failed to fetch tasks', isLoading: false });
        }
    },

    addTask: async (taskData) => {
        set({ isLoading: true, error: null });
        try {
            const response = await api.post('/tasks', taskData);
            set((state) => ({ tasks: [response.data, ...state.tasks], isLoading: false }));
        } catch (error: any) {
            set({ error: error.response?.data?.message || 'Failed to add task', isLoading: false });
            throw error;
        }
    },

    updateTask: async (id, updates) => {
        try {
            // Optimistic update
            set((state) => ({
                tasks: state.tasks.map((t) => (t._id === id ? { ...t, ...updates } : t)),
            }));
            await api.patch(`/tasks/${id}`, updates);
        } catch (error: any) {
            // Revert on failure (simplified)
            set({ error: 'Failed to update task' });
            get().fetchTasks(); // Refetch to sync
        }
    },

    deleteTask: async (id) => {
        try {
            set((state) => ({
                tasks: state.tasks.filter((t) => t._id !== id),
            }));
            await api.delete(`/tasks/${id}`);
        } catch (error: any) {
            set({ error: 'Failed to delete task' });
            get().fetchTasks();
        }
    },
}));
