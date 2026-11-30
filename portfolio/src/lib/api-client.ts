/**
 * Centralized API client for making requests to the backend server
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

/**
 * Makes an API request with automatic URL construction
 * @param endpoint - The API endpoint (e.g., '/api/auth/login')
 * @param options - Fetch options
 * @returns Promise with the response data
 */
export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // If endpoint already has a full URL, use it as is
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.message || 'Request failed');
  }

  return data;
}

/**
 * Returns the full API URL for a given endpoint
 * @param endpoint - The API endpoint
 * @returns Full URL
 */
export function getApiUrl(endpoint: string): string {
  return endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
}
