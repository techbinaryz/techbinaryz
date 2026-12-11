/**
 * Centralized API client for making requests to the backend server
 */

import { authStorage } from './auth-storage';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

/**
 * Makes an API request with automatic URL construction and auth header
 * @param endpoint - The API endpoint (e.g., '/api/auth/login')
 * @param options - Fetch options
 * @returns Promise with the response data
 */
export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {},
  isRetry = false
): Promise<T> {
  // If endpoint already has a full URL, use it as is
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string> | undefined),
  };

  // Only declare JSON content when a body is actually sent;
  // a body-less DELETE/POST with this header makes Fastify's
  // JSON parser fail with FST_ERR_CTP_EMPTY_JSON_BODY.
  if (options.body != null) {
    headers['Content-Type'] = 'application/json';
  }

  const accessToken = authStorage.getAccessToken();
  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers,
  });

  if (response.status === 401 && !isRetry) {
    const refreshed = await refreshTokens();
    if (refreshed) {
      // Retry the original request once with the new token
      return apiFetch<T>(endpoint, options, true);
    }
  }

  let data: any = null;
  try {
    data = await response.json();
  } catch {
    // Response had no JSON body (e.g., empty or HTML error page)
  }

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Request failed with status ${response.status}`);
  }

  return data;
}

/**
 * Refresh the access token using the stored refresh token.
 * Shared promise so concurrent 401s only trigger one refresh call.
 */
let refreshPromise: Promise<boolean> | null = null;

async function refreshTokens(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refreshToken = authStorage.getRefreshToken();
      if (!refreshToken) return false;

      try {
        const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refreshToken }),
        });

        if (!response.ok) return false;

        const data = await response.json();
        if (!data?.access_token) return false;

        authStorage.setAccessToken(data.access_token);
        if (data.refresh_token) {
          authStorage.setRefreshToken(data.refresh_token);
        }
        return true;
      } catch {
        return false;
      } finally {
        // Allow a new refresh attempt on the next 401
        setTimeout(() => {
          refreshPromise = null;
        }, 0);
      }
    })();
  }
  return refreshPromise;
}

/**
 * Returns the full API URL for a given endpoint
 * @param endpoint - The API endpoint
 * @returns Full URL
 */
export function getApiUrl(endpoint: string): string {
  return endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
}
