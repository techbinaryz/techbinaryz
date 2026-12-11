import { useMutation, useQueryClient } from '@tanstack/react-query';
import { serviceKeys, type Service, type ServiceCategory, type PricingType } from './services.query';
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

export interface CreateServiceRequest {
  name: string;
  description: string;
  short_description?: string;
  category?: ServiceCategory;
  icon?: string;
  features?: string[];
  pricing_type?: PricingType;
  starting_price?: number;
  currency?: string;
  is_active?: boolean;
  is_featured?: boolean;
  display_order?: number;
  deliverables?: string[];
  duration_estimate?: string;
}

export interface UpdateServiceRequest extends Partial<CreateServiceRequest> {
  _id?: string;
}

// ============================================================================
// Service Mutations
// ============================================================================

/**
 * Create Service mutation
 * Creates a new service (requires authentication)
 */
export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateServiceRequest) =>
      apiFetch<ApiResponse<Service>>('/api/services', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      // Invalidate services list
      queryClient.invalidateQueries({ queryKey: serviceKeys.lists() });
    },
  });
}

/**
 * Update Service mutation
 * Updates an existing service (requires authentication)
 */
export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateServiceRequest }) =>
      apiFetch<ApiResponse<Service>>(`/api/services/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: (_, variables) => {
      // Invalidate services list and specific service
      queryClient.invalidateQueries({ queryKey: serviceKeys.lists() });
      queryClient.invalidateQueries({ queryKey: serviceKeys.detail(variables.id) });
    },
  });
}

/**
 * Delete Service mutation
 * Deletes a service (requires authentication)
 */
export function useDeleteService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<ApiResponse<null>>(`/api/services/${id}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      // Invalidate services list
      queryClient.invalidateQueries({ queryKey: serviceKeys.lists() });
    },
  });
}
