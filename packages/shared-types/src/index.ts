// Shared types and interfaces across frontend and backend

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

export enum PollStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  CLOSED = 'closed',
  ARCHIVED = 'archived',
}

export enum PollType {
  SINGLE_CHOICE = 'single_choice',
  MULTIPLE_CHOICE = 'multiple_choice',
  RATING = 'rating',
  TEXT = 'text',
}

export interface IUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface IPollOption {
  id: string;
  text: string;
  order: number;
}

export interface IPoll {
  id: string;
  title: string;
  description?: string;
  type: PollType;
  status: PollStatus;
  options: IPollOption[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt?: Date;
}

export interface IResponse {
  id: string;
  pollId: string;
  userId?: string;
  answers: string[];
  createdAt: Date;
}

export interface IAnalytics {
  pollId: string;
  totalResponses: number;
  optionBreakdown: Record<string, number>;
  responseRate: number;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
  },
  POLLS: {
    BASE: '/polls',
    BY_ID: (id: string) => `/polls/${id}`,
    PUBLIC: (id: string) => `/polls/${id}/public`,
  },
  RESPONSES: {
    BASE: '/responses',
    BY_POLL: (pollId: string) => `/responses/poll/${pollId}`,
  },
  ANALYTICS: {
    BY_POLL: (pollId: string) => `/analytics/poll/${pollId}`,
  },
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;
