import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';

// Query Keys
export const faqKeys = {
  all: ['faqs'] as const,
  lists: () => [...faqKeys.all, 'list'] as const,
  list: (filters?: object) => [...faqKeys.lists(), filters] as const,
  details: () => [...faqKeys.all, 'detail'] as const,
  detail: (id: string) => [...faqKeys.details(), id] as const,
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

// FAQ Type (mirrors server/src/models/user/faq.model.ts)
export interface FAQ {
  _id: string;
  question: string;
  answer: string;
  // Populated user object or raw ObjectId depending on the endpoint
  asked_by?: unknown;
  asked_on?: string;
}

// Get all FAQs (public)
export function useFAQs() {
  return useQuery({
    queryKey: faqKeys.list({ scope: 'public' }),
    queryFn: async () => {
      return apiFetch<ApiResponse<FAQ[]>>('/api/faqs?limit=100');
    },
  });
}

// Get single FAQ by ID
export function useFAQ(id: string) {
  return useQuery({
    queryKey: faqKeys.detail(id),
    queryFn: async () => {
      return apiFetch<ApiResponse<FAQ>>(`/api/faqs/${id}`);
    },
    enabled: !!id,
  });
}
