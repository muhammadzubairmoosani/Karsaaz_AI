import { LoginFormData, SignupFormData } from "./validations";
import Cookies from "js-cookie";

// Mock user data
interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  createdAt: string;
  country: string;
}

const MOCK_USERS: MockUser[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    country: "PK",
    password: "Password123",
    avatar: "/avatars/avatar1.jpg",
    createdAt: "2024-01-01",
  },
  {
    id: "2", 
    name: "Jane Smith",
    email: "jane@example.com",
    country: "US",
    password: "Password123",
    avatar: "/avatars/avatar2.jpg",
    createdAt: "2024-01-02",
  },
];

// User type
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  country: string;
  createdAt: string;
}

// Mock JWT token generator
export const generateMockToken = (user: User): string => {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    country: user.country,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours
  };

  // Simple base64 encoding for mock purposes
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  const signature = "mock_signature";

  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

// Decode mock token
export const decodeMockToken = (token: string): { sub: string; email: string; name: string; iat: number; exp: number } | null => {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    
    // Check expiration
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    
    return payload;
  } catch {
    return null;
  }
};

// Delay simulation
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Authentication API
export const mockAuthAPI = {
  // Login
  login: async (credentials: LoginFormData): Promise<{ user: User; token: string }> => {
    await delay(1500); // Simulate network delay

    const user = MOCK_USERS.find(
      u => u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const userWithoutPassword: User = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      country: user.country,
      createdAt: user.createdAt,
    };
    const token = generateMockToken(userWithoutPassword);

    // Store in cookies
    Cookies.set("auth_token", token, { expires: 7 }); // 7 days
    localStorage.setItem("user", JSON.stringify(userWithoutPassword));

    return { user: userWithoutPassword, token };
  },

  // Signup
  signup: async (userData: SignupFormData): Promise<{ user: User; token: string }> => {
    await delay(2000); // Simulate network delay

    // Check if user already exists
    const existingUser = MOCK_USERS.find(u => u.email === userData.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Create new user
    const newUser: User = {
      id: String(Date.now()),
      name: `${userData.first_name} ${userData.last_name}`,
      email: userData.email,
      avatar: "/avatars/default.jpg",
      createdAt: new Date().toISOString(),
      country: userData.country,
    };

    // Add to mock database (in real app, this would be API call)
    const mockUser: MockUser = {
      ...newUser,
      password: userData.password,
      avatar: newUser.avatar || "/avatars/default.jpg",
      country: userData.country,
    };
    MOCK_USERS.push(mockUser);

    const token = generateMockToken(newUser);

    // Store in cookies
    Cookies.set("auth_token", token, { expires: 7 });
    localStorage.setItem("user", JSON.stringify(newUser));

    return { user: newUser, token };
  },

  // Logout
  logout: async (): Promise<void> => {
    await delay(500);
    
    Cookies.remove("auth_token");
    localStorage.removeItem("user");
  },

  // Forgot Password
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    await delay(1000);

    const user = MOCK_USERS.find(u => u.email === email);
    if (!user) {
      throw new Error("No user found with this email address");
    }

    return { message: "Password reset link has been sent to your email" };
  },

  // Verify Token
  verifyToken: async (token: string): Promise<{ user: User }> => {
    await delay(300);

    const payload = decodeMockToken(token);
    if (!payload) {
      throw new Error("Invalid or expired token");
    }

    const user = MOCK_USERS.find(u => u.id === payload.sub);
    if (!user) {
      throw new Error("User not found");
    }

    const userWithoutPassword: User = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      country: user.country,
      createdAt: user.createdAt,
    };
    return { user: userWithoutPassword };
  },

  // Get current user from token
  getCurrentUser: (): User | null => {
    const token = Cookies.get("auth_token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) return null;

    try {
      const payload = decodeMockToken(token);
      if (!payload) return null;

      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },
};

// Helper functions
export const isAuthenticated = (): boolean => {
  const token = Cookies.get("auth_token");
  if (!token) return false;

  const payload = decodeMockToken(token);
  return !!payload;
};

export const getAuthToken = (): string | null => {
  return Cookies.get("auth_token") || null;
}; 