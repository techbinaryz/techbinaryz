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
}

// FAQ Type (mirrors server/src/models/user/faq.model.ts)
export interface FAQ {
  _id: string;
  question: string;
  answer: string;
  asked_by?: unknown;
  asked_on?: string;
}

// Get all FAQs
export function useFAQs() {
  return useQuery({
    queryKey: faqKeys.lists(),
    queryFn: async () => {
      return apiFetch<ApiResponse<FAQ[]>>('/api/faqs?limit=1000');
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
