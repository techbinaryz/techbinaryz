import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

// Query Keys
export const serviceKeys = {
  all: ['services'] as const,
  lists: () => [...serviceKeys.all, 'list'] as const,
  list: (filters?: object) => [...serviceKeys.lists(), filters] as const,
  details: () => [...serviceKeys.all, 'detail'] as const,
  detail: (id: string) => [...serviceKeys.details(), id] as const,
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

// Service Types (mirrors server/src/models/service/services.model.ts)
export type ServiceCategory =
  | 'web_development'
  | 'mobile_development'
  | 'cloud_services'
  | 'consulting'
  | 'design'
  | 'custom_software'
  | 'maintainance'
  | 'other';

export type PricingType = 'fixed' | 'hourly' | 'monthly' | 'custom' | 'contact';

export interface Service {
  _id: string;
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
  created_by?: unknown;
  created_at?: string;
  updated_at?: string;
}

// Get all active services (public)
export function useServices() {
  return useQuery({
    queryKey: serviceKeys.list({ active: true }),
    queryFn: async () => {
      return apiFetch<ApiResponse<Service[]>>('/api/services?is_active=true&limit=100');
    },
  });
}

// Get single service by ID
export function useService(id: string) {
  return useQuery({
    queryKey: serviceKeys.detail(id),
    queryFn: async () => {
      return apiFetch<ApiResponse<Service>>(`/api/services/${id}`);
    },
    enabled: !!id,
  });
}
