# Karsaaz AI Frontend - Technical Setup Guide

## 📋 Project Configuration

### **Project Details**

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand + React Query
- **API Client**: Axios
- **Authentication**: JWT Tokens
- **Deployment**: Vercel
- **AI Assistant**: Cursor.ai Pro

---

## 🚀 Initial Project Setup

### **Step 1: Create Next.js Project**

```bash
npx create-next-app@latest karsaaz-ai-frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd karsaaz-ai-frontend
```

### **Step 2: Install Required Dependencies**

```bash
# UI Components
npm install @radix-ui/react-* lucide-react class-variance-authority clsx tailwind-merge

# State Management
npm install zustand @tanstack/react-query @tanstack/react-query-devtools

# API & Auth
npm install axios js-cookie @types/js-cookie next-auth

# Forms & Validation
npm install react-hook-form @hookform/resolvers zod

# Animations
npm install framer-motion

# Multi-language
npm install next-i18next react-i18next

# UI Utilities
npm install react-hot-toast sonner vaul cmdk

# Development Tools
npm install -D @types/node
```

### **Step 3: Setup shadcn/ui**

```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input label select textarea
npx shadcn-ui@latest add dropdown-menu navigation-menu sheet
npx shadcn-ui@latest add table dialog alert-dialog toast
npx shadcn-ui@latest add tabs accordion form
```

---

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth routes group
│   │   ├── login/
│   │   └── signup/
│   ├── (dashboard)/              # Dashboard routes group
│   │   ├── dashboard/
│   │   ├── orders/
│   │   ├── subscription/
│   │   ├── payment-methods/
│   │   ├── account/
│   │   ├── billing/
│   │   ├── notifications/
│   │   └── affiliate/
│   ├── blog/                     # Blog routes
│   │   ├── [slug]/
│   │   └── page.tsx
│   ├── payment/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Landing page
├── components/                   # Reusable components
│   ├── ui/                       # shadcn components
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── DashboardLayout.tsx
│   ├── forms/                    # Form components
│   │   ├── LoginForm.tsx
│   │   ├── SignupForm.tsx
│   │   ├── PaymentForm.tsx
│   │   └── ContactForm.tsx
│   ├── sections/                 # Page sections
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── AboutUs.tsx
│   │   ├── Pricing.tsx
│   │   └── Testimonials.tsx
│   └── common/                   # Common components
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       └── SEOHead.tsx
├── lib/                          # Utilities & configs
│   ├── api.ts                    # API client setup
│   ├── auth.ts                   # Auth utilities
│   ├── utils.ts                  # General utilities
│   ├── validations.ts            # Zod schemas
│   └── constants.ts              # App constants
├── hooks/                        # Custom hooks
│   ├── useAuth.ts
│   ├── useApi.ts
│   └── useLocalStorage.ts
├── store/                        # Zustand stores
│   ├── authStore.ts
│   ├── userStore.ts
│   └── appStore.ts
├── types/                        # TypeScript types
│   ├── auth.ts
│   ├── user.ts
│   ├── api.ts
│   └── index.ts
└── styles/                       # Additional styles
    └── globals.css
```

---

## ⚙️ Configuration Files

### **1. next.config.js**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ["api.karsaazai.com", "cdn.karsaazai.com"],
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
```

### **2. tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Add Karsaaz AI brand colors here
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        // Add more custom colors
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
```

### **3. .env.local**

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# Payment Gateway
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Other Services
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-key
```

### **4. tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/lib/*": ["./src/lib/*"],
      "@/hooks/*": ["./src/hooks/*"],
      "@/store/*": ["./src/store/*"],
      "@/types/*": ["./src/types/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 🔧 Core Setup Files

### **1. API Client (lib/api.ts)**

```typescript
import axios, { AxiosResponse, AxiosError } from "axios";
import { toast } from "sonner";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle token refresh or redirect to login
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }

    if (error.response?.status >= 500) {
      toast.error("Server error occurred. Please try again.");
    }

    return Promise.reject(error);
  }
);

export default api;

// API endpoint functions
export const authAPI = {
  login: (credentials: LoginCredentials) =>
    api.post("/auth/login", credentials),
  register: (userData: RegisterData) => api.post("/auth/register", userData),
  logout: () => api.post("/auth/logout"),
  refreshToken: () => api.post("/auth/refresh-token"),
};

export const userAPI = {
  getProfile: () => api.get("/user/profile"),
  updateProfile: (data: UpdateProfileData) => api.put("/user/profile", data),
  changePassword: (data: ChangePasswordData) => api.put("/user/password", data),
};

export const paymentAPI = {
  getPaymentMethods: () => api.get("/payment-methods"),
  addPaymentMethod: (data: PaymentMethodData) =>
    api.post("/payment-methods", data),
  processPayment: (data: PaymentData) => api.post("/payment/process", data),
};

// Add more API groups as needed
```

### **2. Auth Store (store/authStore.ts)**

```typescript
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: (user, token) => {
        localStorage.setItem("access_token", token);
        set({
          user,
          token,
          isAuthenticated: true,
          isLoading: false,
        });
      },

      logout: () => {
        localStorage.removeItem("access_token");
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      updateUser: (updatedUser) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updatedUser },
          });
        }
      },

      setLoading: (loading) => {
        set({ isLoading: loading });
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
```

### **3. Validation Schemas (lib/validations.ts)**

```typescript
import { z } from "zod";

// Auth validations
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    phone: z.string().optional(),
    acceptTerms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Payment validations
export const paymentSchema = z.object({
  cardNumber: z.string().min(16, "Invalid card number"),
  expiryMonth: z.string().min(2, "Invalid month"),
  expiryYear: z.string().min(4, "Invalid year"),
  cvv: z.string().min(3, "Invalid CVV"),
  cardholderName: z.string().min(2, "Cardholder name required"),
  billingAddress: z.object({
    street: z.string().min(1, "Street address required"),
    city: z.string().min(1, "City required"),
    state: z.string().min(1, "State required"),
    zipCode: z.string().min(1, "ZIP code required"),
    country: z.string().min(1, "Country required"),
  }),
});

// Profile update validation
export const profileUpdateSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().optional(),
  avatar: z.string().optional(),
  language: z.enum(["en", "ur", "ps"]),
});

// Comment validation
export const commentSchema = z.object({
  content: z.string().min(1, "Comment cannot be empty"),
  postId: z.string(),
  parentId: z.string().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
```

### **4. Custom Hooks (hooks/useAuth.ts)**

```typescript
import { useAuthStore } from "@/store/authStore";
import { authAPI } from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, login, logout, setLoading } =
    useAuthStore();
  const router = useRouter();

  const handleLogin = async (credentials: LoginFormData) => {
    try {
      setLoading(true);
      const response = await authAPI.login(credentials);
      const { user, access_token } = response.data;

      login(user, access_token);
      toast.success("Login successful!");
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (userData: RegisterFormData) => {
    try {
      setLoading(true);
      const response = await authAPI.register(userData);
      const { user, access_token } = response.data;

      login(user, access_token);
      toast.success("Registration successful!");
      router.push("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      logout();
      toast.success("Logged out successfully");
      router.push("/");
    } catch (error) {
      // Even if API call fails, logout locally
      logout();
      router.push("/");
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
  };
};
```

---

## 🎨 UI Components Setup

### **1. Layout Components (components/layout/Header.tsx)**

```typescript
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Globe } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import AuthDrawer from "@/components/forms/AuthDrawer";

export default function Header() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [language, setLanguage] = useState("en");
  const { isAuthenticated, user } = useAuth();

  const toggleLanguage = () => {
    const nextLang = language === "en" ? "ur" : language === "ur" ? "ps" : "en";
    setLanguage(nextLang);
    // Implement language switching logic
  };

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg"></div>
          <span className="font-bold text-xl">Karsaaz AI</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/#features"
            className="hover:text-primary transition-colors"
          >
            Features
          </Link>
          <Link
            href="/#pricing"
            className="hover:text-primary transition-colors"
          >
            Pricing
          </Link>
          <Link href="/blog" className="hover:text-primary transition-colors">
            Blog
          </Link>
          <Link
            href="/#contact"
            className="hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Language Switcher */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="hidden md:flex"
          >
            <Globe className="w-4 h-4 mr-2" />
            {language.toUpperCase()}
          </Button>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button variant="default">Dashboard</Button>
            </Link>
          ) : (
            <Button onClick={() => setIsAuthOpen(true)}>Account</Button>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>{/* Mobile navigation content */}</SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Auth Drawer */}
      <AuthDrawer open={isAuthOpen} onOpenChange={setIsAuthOpen} />
    </header>
  );
}
```

### **2. Dashboard Layout (components/layout/DashboardLayout.tsx)**

```typescript
"use client";

import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <div className="flex">
        <DashboardSidebar />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
```

---

## 🔒 Authentication Implementation

### **1. Auth Drawer Component**

```typescript
"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

interface AuthDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AuthDrawer({ open, onOpenChange }: AuthDrawerProps) {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Welcome to Karsaaz AI</SheetTitle>
        </SheetHeader>

        <div className="mt-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <LoginForm onSuccess={() => onOpenChange(false)} />
            </TabsContent>

            <TabsContent value="signup" className="mt-6">
              <SignupForm onSuccess={() => onOpenChange(false)} />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
```

---

## 📱 Responsive Design Setup

### **1. Responsive Breakpoints**

```css
/* globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96%;
    --secondary-foreground: 222.2 84% 4.9%;
    --muted: 210 40% 96%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }
}

@layer components {
  .container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }

  .page-hero {
    @apply py-20 lg:py-32 text-center;
  }

  .section-padding {
    @apply py-16 lg:py-24;
  }

  .card-hover {
    @apply transition-all duration-300 hover:shadow-lg hover:-translate-y-1;
  }
}

/* Custom animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 🚀 Performance Optimizations

### **1. Next.js Image Optimization**

```typescript
// components/common/OptimizedImage.tsx
import Image from "next/image";
import { useState } from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}

export default function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={`transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        onLoadingComplete={() => setIsLoading(false)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  );
}
```

### **2. Code Splitting Setup**

```typescript
// Dynamic imports for heavy components
import dynamic from "next/dynamic";

const DashboardCharts = dynamic(() => import("@/components/DashboardCharts"), {
  loading: () => <div>Loading charts...</div>,
  ssr: false,
});

const AffiliateAnalytics = dynamic(
  () => import("@/components/AffiliateAnalytics"),
  {
    loading: () => <div>Loading analytics...</div>,
  }
);

// Lazy load non-critical components
const BlogComments = dynamic(() => import("@/components/BlogComments"));
const SocialShare = dynamic(() => import("@/components/SocialShare"));
```

---

## 🔍 SEO Setup

### **1. SEO Component**

```typescript
// components/common/SEOHead.tsx
import Head from "next/head";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

export default function SEOHead({
  title,
  description,
  keywords,
  image = "/images/og-image.jpg",
  url = "https://karsaazai.com",
  type = "website",
}: SEOHeadProps) {
  const fullTitle = `${title} | Karsaaz AI`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={url} />
    </Head>
  );
}
```

---

## 📊 Analytics Setup

### **1. Google Analytics**

```typescript
// lib/analytics.ts
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

export const trackPageView = (url: string) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};
```

---

## 🔧 Development Commands

### **Package.json Scripts**

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "analyze": "ANALYZE=true next build"
  }
}
```

### **Development Workflow**

```bash
# Start development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint:fix

# Build for production
npm run build

# Start production server
npm start
```

---

## 📦 Deployment Configuration

### **1. Vercel Deployment**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Production deployment
vercel --prod
```

### **2. vercel.json**

```json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "devCommand": "next dev",
  "installCommand": "npm install",
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "env": {
    "NEXT_PUBLIC_API_URL": "@api-url",
    "NEXT_PUBLIC_GA_ID": "@ga-id"
  }
}
```

---

## 🎯 Development Best Practices

### **1. Code Organization**

- Use TypeScript for type safety
- Implement proper error boundaries
- Follow Next.js App Router patterns
- Use consistent naming conventions
- Implement proper loading states

### **2. Performance**

- Optimize images with Next.js Image
- Implement code splitting
- Use React Query for API caching
- Minimize bundle size
- Implement proper SEO

### **3. Security**

- Validate all user inputs
- Implement proper authentication
- Use environment variables for secrets
- Implement CSRF protection
- Sanitize user-generated content

---

**Setup Complete!** 🎉

This technical setup provides a solid foundation for the Karsaaz AI frontend development with all necessary configurations, best practices, and optimization strategies.
