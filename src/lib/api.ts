import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import Cookies from 'js-cookie';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://karchat.karsaazebs.com';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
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
    console.log('🔍 Axios interceptor error:', {
      status: error.response?.status,
      url: error.config?.url,
      method: error.config?.method
    });
    
    // Handle 401 errors - redirect to login
    // But don't redirect for auth-related endpoints (login, signup, forgot password)
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      const isAuthEndpoint = url.includes('/token') || 
                            url.includes('/website-user-creation') || 
                            url.includes('/reset-password') ||
                            url.includes('/update-password');
      
      console.log('🔍 401 error on URL:', url, 'isAuthEndpoint:', isAuthEndpoint);
      
      if (!isAuthEndpoint) {
        console.log('🔄 Redirecting to home page due to 401 error');
        Cookies.remove('auth_token');
        window.location.href = '/';
      } else {
        console.log('🚫 Not redirecting - auth endpoint error');
      }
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

// Subscription Types
export interface Subscription {
  subscription_id: number;
  consumed_space: number;
  mobile_signup: boolean;
  start_date: string;
  currency_id: number;
  payment_accepted: boolean;
  id: number;
  expire_date: string;
  amount: number;
  transaction_id: number;
  pic_payment_receipt: string | null;
  status_id: number;
  message: string | null;
  woocommerce_order_id: string | null;
  allocated_balance: number;
  payment_date: string | null;
  stripe_subscription_id: string;
  consumed_balance: number;
  message_voice: string | null;
  is_active: boolean;
  user_id: number;
  allocated_space: number;
  stripe_user_subscription_id: string;
  subscription_name: string;
  subscription_description: string;
}

export interface SubscriptionsResponse {
  status_code: number;
  detail: string;
  subscription_list: Subscription[];
}

// New interface for single active subscription response
export interface UserSubscriptionResponse {
  status_code: number;
  detail: string;
  subscription: Subscription | null;
}

// Direct subscription response (for /users/subscriptions endpoint)
export type DirectSubscriptionResponse = Subscription;

// Payment Methods API Response Type
export interface PaymentMethodAPIResponse {
  user_email: string;
  stripe_customer_id: string;
  payment_methods: Array<{
    id: string;
    object: string;
    allow_redisplay: string;
    billing_details: {
      address: {
        city: string | null;
        country: string | null;
        line1: string | null;
        line2: string | null;
        postal_code: string | null;
        state: string | null;
      };
      email: string;
      name: string;
      phone: string | null;
      tax_id: string | null;
    };
    card: {
      brand: string;
      display_brand: string;
      exp_month: number;
      exp_year: number;
      last4: string;
    };
    created: number;
    customer: string;
    livemode: boolean;
    metadata: Record<string, unknown>;
    type: string;
  }>;
}

// Authentication API Service
export const authAPI = {
  // Login
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    try {
      console.log('🚀 Sending login request:', credentials);
      
      // Convert to URLSearchParams for form-urlencoded
      const formData = new URLSearchParams();
      formData.append('username', credentials.username);
      formData.append('password', credentials.password);
      
      const response = await apiClient.post<LoginResponse>('/token', formData);
      
      console.log('✅ Login response:', response.data);
      
      // Store token in cookie
      Cookies.set('auth_token', response.data.access_token, { expires: 7 });
      console.log('🍪 Token stored in cookie:', response.data.access_token);
      
      return response.data;
    } catch (error) {
      console.error('❌ Login error:', error);
      if (axios.isAxiosError(error)) {
        console.log('🔍 Login error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          url: error.config?.url,
          data: error.response?.data
        });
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
      console.log('🚀 Sending signup request:', userData);
      
      // Convert to URLSearchParams for form-urlencoded
      const formData = new URLSearchParams();
      formData.append('first_name', userData.first_name);
      formData.append('last_name', userData.last_name);
      formData.append('email', userData.email);
      formData.append('phone_number', userData.phone_number);
      formData.append('password', userData.password);
      formData.append('country', userData.country);
      
      const response = await apiClient.post<SignupResponse>('/website-user-creation', formData);
      
      console.log('✅ Signup response:', response.data);
      
      // Store token in cookie
      Cookies.set('auth_token', response.data.user.access_token, { expires: 7 });
      console.log('🍪 Token stored in cookie:', response.data.user.access_token);
      
      return response.data;
    } catch (error) {
      console.error('❌ Signup error:', error);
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
      const formData = new URLSearchParams();
      formData.append('email', email);
      
      const response = await apiClient.post<string>('/reset-password-email', formData);
      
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
      const formData = new URLSearchParams();
      formData.append('email', email);
      formData.append('code', code);
      
      const response = await apiClient.post<string>('/reset-password-verify-otp', formData);
      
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
      const formData = new URLSearchParams();
      formData.append('email', email);
      formData.append('password', password);
      
      const response = await apiClient.post<string>('/update-password', formData);
      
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

  // Get User Subscriptions (old endpoint)
  getSubscriptions: async (): Promise<SubscriptionsResponse> => {
    try {
      console.log('🚀 Fetching user subscriptions...');
      
      const response = await apiClient.get<SubscriptionsResponse>('/users/subscriptions-list');
      
      console.log('✅ Subscriptions response:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('❌ Get subscriptions error:', error);
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Get User Subscriptions (new endpoint - returns current active subscription only)
  getUserSubscriptions: async (): Promise<DirectSubscriptionResponse> => {
    try {
      console.log('🚀 Fetching user current active subscription...');
      
      const response = await apiClient.get<DirectSubscriptionResponse>('/users/subscriptions');
      
      console.log('✅ User active subscription response:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('❌ Get user active subscription error:', error);
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Cancel Subscription
  cancelSubscription: async (): Promise<{ message: string }> => {
    try {
      console.log('🚀 Cancelling subscription...');
      
      const response = await apiClient.post<string>('/cancel-subscription');
      
      console.log('✅ Cancel subscription response:', response.data);
      
      return { message: response.data || 'Subscription cancelled successfully' };
    } catch (error) {
      console.error('❌ Cancel subscription error:', error);
      if (axios.isAxiosError(error)) {
        console.log('🔍 Cancel subscription error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          url: error.config?.url,
          data: error.response?.data
        });
        
        // Handle different error response formats
        let errorMessage = 'Failed to cancel subscription';
        
        if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === 'object') {
            // Handle the specific backend error about 'updated_subscription'
            if (error.response.data.detail) {
              if (typeof error.response.data.detail === 'string') {
                errorMessage = error.response.data.detail;
              } else if (Array.isArray(error.response.data.detail)) {
                errorMessage = error.response.data.detail[0]?.msg || errorMessage;
              }
            }
          }
        }
        
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  // Create Checkout Session
  createCheckoutSession: async (price_id: string): Promise<{ checkout_url: string }> => {
    try {
      console.log('🚀 Creating checkout session for price_id:', price_id);
      
      // Convert to URLSearchParams for form-urlencoded
      const formData = new URLSearchParams();
      formData.append('price_id', price_id);
      
      const response = await apiClient.post<{ checkout_url: string }>('/create-checkout-session', formData);
      
      console.log('✅ Checkout session response:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('❌ Create checkout session error:', error);
      if (axios.isAxiosError(error)) {
        console.log('🔍 Checkout session error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          url: error.config?.url,
          data: error.response?.data
        });
        
        // Handle different error response formats
        let errorMessage = 'Failed to create checkout session';
        
        if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === 'object') {
            const errorData = error.response.data as Record<string, unknown>;
            if (errorData.detail) {
              if (typeof errorData.detail === 'string') {
                errorMessage = errorData.detail;
              } else if (Array.isArray(errorData.detail)) {
                const detailItem = errorData.detail[0] as Record<string, unknown>;
                errorMessage = (detailItem?.msg as string) || errorMessage;
              }
            } else if (errorData.error) {
              errorMessage = errorData.error as string;
            }
          }
        }
        
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  // Get Customer Invoices
  getCustomerInvoices: async (page: number = 1, per_page: number = 10): Promise<{
    user_email: string;
    stripe_customer_id: string;
    page: number;
    per_page: number;
    total_invoice_count: number;
    total_pages: number;
    invoices: Array<{
      id: string;
      number: string;
      created: number;
      status: string;
      total: number;
      currency: string;
      hosted_invoice_url: string;
      invoice_pdf: string;
      lines: {
        data: Array<{
          description: string;
          amount: number;
          currency: string;
        }>;
      };
    }>;
  }> => {
    try {
      console.log('🚀 Fetching customer invoices...');
      
      const response = await apiClient.get(`/customer-invoices?page=${page}&per_page=${per_page}`);
      
      console.log('✅ Customer invoices response:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('❌ Get customer invoices error:', error);
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data as ErrorResponse;
        const message = errorData?.detail?.[0]?.msg || error.message;
        throw new Error(message);
      }
      throw error;
    }
  },

  // Update User
  updateUser: async (userData: { first_name: string; last_name: string }): Promise<{ message: string; user: { id: number; first_name: string; last_name: string; email: string } }> => {
    try {
      console.log('🚀 Updating user profile:', userData);
      
      // Convert to URLSearchParams for form-urlencoded
      const formData = new URLSearchParams();
      formData.append('first_name', userData.first_name);
      formData.append('last_name', userData.last_name);
      
      const response = await apiClient.put<{ message: string; user: { id: number; first_name: string; last_name: string; email: string } }>('/update-user', formData);
      
      console.log('✅ Update user response:', response.data);
      
      return response.data;
    } catch (error) {
      console.error('❌ Update user error:', error);
      if (axios.isAxiosError(error)) {
        console.log('🔍 Update user error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          url: error.config?.url,
          data: error.response?.data
        });
        
        // Handle different error response formats
        let errorMessage = 'Failed to update profile';
        
        if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === 'object') {
            const errorData = error.response.data as Record<string, unknown>;
            if (errorData.detail) {
              if (typeof errorData.detail === 'string') {
                errorMessage = errorData.detail;
              } else if (Array.isArray(errorData.detail)) {
                const detailItem = errorData.detail[0] as Record<string, unknown>;
                errorMessage = (detailItem?.msg as string) || errorMessage;
              }
            } else if (errorData.error) {
              errorMessage = errorData.error as string;
            }
          }
        }
        
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  // Delete Account
  deleteAccount: async (email: string): Promise<{ message: string }> => {
    try {
      console.log('🚀 Deleting account for email:', email);
      
      const response = await apiClient.delete<string>('/account-delete-website', {
        data: { email }
      });
      
      console.log('✅ Delete account response:', response.data);
      
      return { message: response.data || 'Account deleted successfully' };
    } catch (error) {
      console.error('❌ Delete account error:', error);
      if (axios.isAxiosError(error)) {
        console.log('🔍 Delete account error details:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          url: error.config?.url,
          data: error.response?.data
        });
        
        // Handle different error response formats
        let errorMessage = 'Failed to delete account';
        
        if (error.response?.data) {
          if (typeof error.response.data === 'string') {
            errorMessage = error.response.data;
          } else if (typeof error.response.data === 'object') {
            const errorData = error.response.data as Record<string, unknown>;
            if (errorData.detail) {
              if (typeof errorData.detail === 'string') {
                errorMessage = errorData.detail;
              } else if (Array.isArray(errorData.detail)) {
                const detailItem = errorData.detail[0] as Record<string, unknown>;
                errorMessage = (detailItem?.msg as string) || errorMessage;
              }
            } else if (errorData.error) {
              errorMessage = errorData.error as string;
            }
          }
        }
        
        throw new Error(errorMessage);
      }
      throw error;
    }
  },

  // Get Payment Methods
  getPaymentMethods: async (): Promise<PaymentMethodAPIResponse> => {
    try {
      const response = await apiClient.get<PaymentMethodAPIResponse>("/get-payment-methods");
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
};

// Export axios instance for other API calls
export default apiClient; 