import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authAPI, LoginResponse, SignupResponse } from "@/lib/api";
import { LoginFormData, SignupFormData } from "@/lib/validations";
import Cookies from "js-cookie";

// User type from API
export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number?: string | null;
  country?: string;
  is_session_matched?: boolean;
  is_first_login?: boolean;
  is_subscription?: boolean;
}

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
  updateUser: (userData: { first_name: string; last_name: string }) => Promise<void>;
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
          console.log('📝 Login form data received:', credentials);
          
          const response: LoginResponse = await authAPI.login({
            username: credentials.email,
            password: credentials.password
          });
          
          console.log('📦 Login API response received:', response);
          
          // Convert API response to User format
          const user: User = {
            id: response.id,
            first_name: response.first_name,
            last_name: response.last_name,
            email: response.email,
            phone_number: response.phone_number,
            is_session_matched: response.is_session_matched,
            is_first_login: response.is_first_login,
            is_subscription: response.is_subscription,
          };
          
          console.log('👤 User object created:', user);
          console.log('🔑 Access token:', response.access_token);
          
          set({
            user,
            token: response.access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          console.log('✅ Login auth state updated successfully');
        } catch (error) {
          console.error('❌ Login failed in store:', error);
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
          console.log('📝 Form data received:', userData);
          
          // Convert form data to API format
          const apiData = {
            first_name: userData.first_name,
            last_name: userData.last_name,
            email: userData.email,
            phone_number: userData.phone_number || "",
            password: userData.password,
            country: userData.country,
          };
          
          console.log('🔄 Converting to API format:', apiData);
          
          const response: SignupResponse = await authAPI.signup(apiData);
          
          console.log('📦 API response received:', response);
          
          // Convert API response to User format
          const user: User = {
            id: response.user.id,
            first_name: response.user.first_name,
            last_name: response.user.last_name,
            email: response.user.email,
            country: apiData.country,
          };
          
          console.log('👤 User object created:', user);
          console.log('🔑 Access token:', response.user.access_token);
          
          set({
            user,
            token: response.user.access_token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          
          console.log('✅ Auth state updated successfully');
        } catch (error) {
          console.error('❌ Signup failed in store:', error);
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
          await authAPI.logout();
          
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
          await authAPI.forgotPassword(email);
          set({ isLoading: false });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to send reset email",
          });
          throw error;
        }
      },

      // Update user action
      updateUser: async (userData: { first_name: string; last_name: string }) => {
        set({ isLoading: true, error: null });
        try {
          const response = await authAPI.updateUser(userData);
          
          // Update the user state with the new data
          set((state) => ({
            user: state.user ? {
              ...state.user,
              first_name: response.user.first_name,
              last_name: response.user.last_name,
            } : null,
            isLoading: false,
          }));
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to update user",
          });
          throw error;
        }
      },

      // Clear error
      clearError: () => {
        set({ error: null });
      },

      // Initialize auth from stored data
      initializeAuth: async () => {
        try {
          // Check if token exists in cookies
          const token = Cookies.get('auth_token');
          
          if (token) {
            // For now, we'll assume user is authenticated if token exists
            // In a real app, you might want to verify the token with the server
            set({
              token: token,
              isAuthenticated: true,
            });
          } else {
            set({
              user: null,
              token: null,
              isAuthenticated: false,
            });
          }
        } catch {
          // If initialization fails, user is not authenticated
          set({
            user: null,
            token: null,
            isAuthenticated: false,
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
    updateUser: authStore.updateUser,
    clearError: authStore.clearError,
    initializeAuth: authStore.initializeAuth,
  };
}; 