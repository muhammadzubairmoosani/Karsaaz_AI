import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User, mockAuthAPI } from "@/lib/mockAuth";
import { LoginFormData, SignupFormData } from "@/lib/validations";

interface AuthState {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  login: (credentials: LoginFormData) => Promise<void>;
  signup: (userData: SignupFormData) => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  clearError: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Initial state
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Login action
      login: async (credentials: LoginFormData) => {
        set({ isLoading: true, error: null });
        
        try {
          const { user, token } = await mockAuthAPI.login(credentials);
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Login failed",
          });
          throw error;
        }
      },

      // Signup action
      signup: async (userData: SignupFormData) => {
        set({ isLoading: true, error: null });
        
        try {
          const { user, token } = await mockAuthAPI.signup(userData);
          
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Signup failed",
          });
          throw error;
        }
      },

      // Logout action
      logout: async () => {
        set({ isLoading: true });
        
        try {
          await mockAuthAPI.logout();
          
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        } catch {
          // Even if logout API fails, clear local state
          set({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
        }
      },

      // Forgot password action
      forgotPassword: async (email: string) => {
        set({ isLoading: true, error: null });
        
        try {
          await mockAuthAPI.forgotPassword(email);
          set({ isLoading: false });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to send reset email",
          });
          throw error;
        }
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },

      // Initialize auth from stored data
      initializeAuth: () => {
        const currentUser = mockAuthAPI.getCurrentUser();
        
        if (currentUser) {
          set({
            user: currentUser,
            token: mockAuthAPI.getCurrentUser() ? "token_exists" : null,
            isAuthenticated: true,
          });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Custom hook for easier usage
export const useAuth = () => {
  const authStore = useAuthStore();
  
  return {
    // State
    user: authStore.user,
    token: authStore.token,
    isAuthenticated: authStore.isAuthenticated,
    isLoading: authStore.isLoading,
    error: authStore.error,
    
    // Actions
    login: authStore.login,
    signup: authStore.signup,
    logout: authStore.logout,
    forgotPassword: authStore.forgotPassword,
    clearError: authStore.clearError,
    initializeAuth: authStore.initializeAuth,
  };
}; 