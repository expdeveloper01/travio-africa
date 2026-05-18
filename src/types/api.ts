// types/api.ts

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown,
    public url?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: string;
}

export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchResults {
  tours: Array<{
    id: string;
    title: string;
    slug: string;
    image: string;
    price: number;
  }>;
  destinations: Array<{
    id: string;
    title: string;
    slug: string;
    tours: string;
  }>;
  total: number;
}
