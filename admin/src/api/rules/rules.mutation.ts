import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ruleKeys, type Rule } from './rules.query';
import { apiFetch } from '@/lib/api-client';

// API Response Type
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// ============================================================================
// Request Types
// ============================================================================

export interface CreateRuleRequest {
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
}

export interface UpdateRuleRequest extends Partial<CreateRuleRequest> {
  _id?: string;
}

// ============================================================================
// API Helper Functions
// ============================================================================

// Using centralized API client from lib/api-client.ts
// No need to define ruleFetch here anymore

// ============================================================================
// Rule Mutations
// ============================================================================

/**
 * Create Rule mutation
 * Creates a new rule (requires authentication)
 */
export function useCreateRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRuleRequest) =>
      apiFetch<ApiResponse<Rule>>('/api/rules', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      // Invalidate rules list
      queryClient.invalidateQueries({ queryKey: ruleKeys.lists() });
    },
  });
}

/**
 * Update Rule mutation
 * Updates an existing rule (requires authentication)
 */
export function useUpdateRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRuleRequest }) =>
      apiFetch<ApiResponse<Rule>>(`/api/rules/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: (_, variables) => {
      // Invalidate rules list and specific rule
      queryClient.invalidateQueries({ queryKey: ruleKeys.lists() });
      queryClient.invalidateQueries({ queryKey: ruleKeys.detail(variables.id) });
    },
  });
}

/**
 * Delete Rule mutation
 * Deletes a rule (requires authentication)
 */
export function useDeleteRule() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<ApiResponse<null>>(`/api/rules/${id}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      // Invalidate rules list
      queryClient.invalidateQueries({ queryKey: ruleKeys.lists() });
    },
  });
}
