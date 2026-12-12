import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

// Query Keys
export const ruleKeys = {
  all: ['rules'] as const,
  lists: () => [...ruleKeys.all, 'list'] as const,
  list: (filters?: object) => [...ruleKeys.lists(), filters] as const,
  details: () => [...ruleKeys.all, 'detail'] as const,
  detail: (id: string) => [...ruleKeys.details(), id] as const,
};

// API Response Type
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Rule Types
export type RuleCategory = 'general' | 'privacy' | 'security' | 'content' | 'user_conduct' | 'other';

export interface Rule {
  _id: string;
  title: string;
  description: string;
  category?: RuleCategory;
  rule_number?: string;
  is_active?: boolean;
  is_mandatory?: boolean;
  display_order?: number;
  effective_date?: string;
  // Populated user object or raw ObjectId depending on the endpoint
  last_modified_by?: unknown;
  created_at?: string;
  updated_at?: string;
}

// Get all active rules (public)
export function useRules() {
  return useQuery({
    queryKey: ruleKeys.list({ active: true }),
    queryFn: async () => {
      return apiFetch<ApiResponse<Rule[]>>('/api/rules?is_active=true&limit=100');
    },
  });
}

// Get single rule by ID
export function useRule(id: string) {
  return useQuery({
    queryKey: ruleKeys.detail(id),
    queryFn: async () => {
      return apiFetch<ApiResponse<Rule>>(`/api/rules/${id}`);
    },
    enabled: !!id,
  });
}
