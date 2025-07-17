import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import Cookies from 'js-cookie';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://karchat.karsaazebs.com';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = Cookies.get('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    // Handle 401 errors - redirect to login
    if (error.response?.status === 401) {
      Cookies.remove('auth_token');
      window.location.href = '/';
    }
    
    return Promise.reject(error);
  }
);

// API Response Types
export interface LoginResponse {
  access_token: string;
  token_type: string;
  first_name: string;
  email: string;
  last_name: string;
  id: number;
  phone_number: string | null;
  is_session_matched: boolean;
  is_first_login: boolean;
  is_subscription: boolean;
}

export interface SignupResponse {
  status_code: number;
  message: string;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    access_token: string;
  };
}

export interface ErrorResponse {
  detail: Array<{
    loc: [string, number];
    msg: string;
    type: string;
  }>;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignupRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  password: string;
  country: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

// Authentication API Service
export const authAPI = {
  // Login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await apiClient.post<LoginResponse>('/token', credentials);
      
      // Store token in cookie
      Cookies.set('auth_token', response.data.access_token, { expires: 7 });
      
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Signup
  signup: async (userData: SignupRequest): Promise<SignupResponse> => {
    try {
      const response = await apiClient.post<SignupResponse>('/website-user-creation', userData);
      
      // Store token in cookie
      Cookies.set('auth_token', response.data.user.access_token, { expires: 7 });
      
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Logout (no API call, just clear storage)
  logout: async (): Promise<void> => {
    // Clear local storage and cookies
    Cookies.remove('auth_token');
    localStorage.removeItem('user');
  },

  // Forgot Password
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    try {
      const response = await apiClient.post<string>('/reset-password-email', { email });
      
      return { message: response.data || 'Password reset email sent' };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Verify OTP
  verifyOTP: async (email: string, code: string): Promise<{ message: string }> => {
    try {
      const response = await apiClient.post<string>('/reset-password-verify-otp', { email, code });
      
      return { message: response.data || 'OTP verified successfully' };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Reset Password
  resetPassword: async (email: string, password: string): Promise<{ message: string }> => {
    try {
      const response = await apiClient.post<string>('/update-password', { email, password });
      
      return { message: response.data || 'Password updated successfully' };
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },
};

// Export axios instance for other API calls
export default apiClient; 