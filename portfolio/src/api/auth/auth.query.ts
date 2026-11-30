import { useQuery } from '@tanstack/react-query';
import { authStorage } from '@/lib/auth-storage';
import { apiFetch } from '@/lib/api-client';

// Query Keys
export const authKeys = {
  all: ['auth'] as const,
  session: () => [...authKeys.all, 'session'] as const,
  user: () => [...authKeys.all, 'user'] as const,
  profile: () => [...authKeys.all, 'profile'] as const,
} as const;

// API Response Type
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// User Type
export interface AuthUser {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  role?: string;
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Session Type
export interface AuthSession {
  user: AuthUser;
  authenticated: boolean;
  expiresAt?: string;
}

/**
 * Get current authentication session
 * Validates the current user session from the server
 */
export function useAuthSession() {
  return useQuery({
    queryKey: authKeys.session(),
    queryFn: async () => {
      return apiFetch<ApiResponse<AuthSession>>('/api/auth/session');
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });
}

/**
 * Get current authenticated user profile
 * Fetches detailed user profile information
 */
export function useAuthProfile() {
  return useQuery({
    queryKey: authKeys.profile(),
    queryFn: async () => {
      return apiFetch<ApiResponse<AuthUser>>('/api/auth/profile');
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    retry: false,
  });
}

/**
 * Verify if user is authenticated
 * Lightweight check for authentication status
 */
export function useAuthCheck() {
  return useQuery({
    queryKey: [...authKeys.all, 'check'],
    queryFn: async () => {
      return apiFetch<{ authenticated: boolean }>('/api/auth/check').catch(() => ({ authenticated: false }));
    },
    staleTime: 2 * 60 * 1000, // 2 minutes
    retry: false,
  });
}

/**
 * Get current authentication state from storage
 * Returns user and authentication status without making API calls
 * Use this for immediate auth checks in components
 */
export function useAuth() {
  const user = typeof window !== 'undefined' ? authStorage.getUser() : null;
  const isAuthenticated = typeof window !== 'undefined' ? authStorage.isAuthenticated() : false;
  const accessToken = typeof window !== 'undefined' ? authStorage.getAccessToken() : null;
  const refreshToken = typeof window !== 'undefined' ? authStorage.getRefreshToken() : null;

  return {
    user,
    isAuthenticated,
    accessToken,
    refreshToken,
    isUser: user?.role === 'user',
    isAdmin: user?.role === 'admin',
  };
}
