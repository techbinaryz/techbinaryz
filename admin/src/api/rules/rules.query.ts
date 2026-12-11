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
}

// Rule Type
export interface Rule {
  _id: string;
  title: string;
  description: string;
  category?: string;
  priority?: number;
  active?: boolean;
  rule_number?: string;
  is_active?: boolean;
  is_mandatory?: boolean;
  display_order?: number;
  effective_date?: string;
  last_modified_by?: string;
  created_at?: string;
  updated_at?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Get all rules (admin view - includes inactive)
export function useRules() {
  return useQuery({
    queryKey: ruleKeys.lists(),
    queryFn: async () => {
      return apiFetch<ApiResponse<Rule[]>>('/api/rules');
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
