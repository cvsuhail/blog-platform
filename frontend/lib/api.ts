/**
 * API client for communicating with Django backend.
 * 
 * WHY: Centralized API client ensures consistent error handling,
 * base URL configuration, and type safety across the application.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export interface Author {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  article_count: number;
  created_at: string;
  updated_at: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  author: Author;
  category: Category | null;
  tags: Tag[];
  featured_image: string | null;
  status: string;
  meta_title?: string;
  meta_description?: string;
  published_at: string | null;
  created_at: string;
  updated_at?: string;
  view_count: number;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Articles
  async getArticles(params?: {
    search?: string;
    category?: number;
    tags?: number;
    author?: number;
    ordering?: string;
    page?: number;
  }): Promise<PaginatedResponse<Article>> {
    const queryParams = new URLSearchParams();
    
    if (params?.search) queryParams.append('search', params.search);
    if (params?.category) queryParams.append('category', params.category.toString());
    if (params?.tags) queryParams.append('tags', params.tags.toString());
    if (params?.author) queryParams.append('author', params.author.toString());
    if (params?.ordering) queryParams.append('ordering', params.ordering);
    if (params?.page) queryParams.append('page', params.page.toString());

    const query = queryParams.toString();
    return this.request<PaginatedResponse<Article>>(
      `/articles/${query ? `?${query}` : ''}`
    );
  }

  async getArticle(slug: string): Promise<Article> {
    return this.request<Article>(`/articles/${slug}/`);
  }

  async getFeaturedArticles(): Promise<Article[]> {
    return this.request<Article[]>('/articles/featured/');
  }

  async getRecentArticles(): Promise<Article[]> {
    return this.request<Article[]>('/articles/recent/');
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return this.request<Category[]>('/categories/');
  }

  async getCategory(slug: string): Promise<Category> {
    return this.request<Category>(`/categories/${slug}/`);
  }

  async getCategoryArticles(slug: string): Promise<Article[]> {
    return this.request<Article[]>(`/categories/${slug}/articles/`);
  }

  // Tags
  async getTags(): Promise<Tag[]> {
    return this.request<Tag[]>('/tags/');
  }

  async getTag(slug: string): Promise<Tag> {
    return this.request<Tag>(`/tags/${slug}/`);
  }

  async getTagArticles(slug: string): Promise<Article[]> {
    return this.request<Article[]>(`/tags/${slug}/articles/`);
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

