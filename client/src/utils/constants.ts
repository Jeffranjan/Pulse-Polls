export const APP_NAME = 'PollPlatform';
export const APP_DESCRIPTION = 'Create polls and gather feedback in seconds';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken',
  USER: 'user',
  THEME: 'theme',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  CREATE_POLL: '/dashboard/create',
  POLL_DETAILS: (id: string) => `/dashboard/polls/${id}`,
  PUBLIC_POLL: (id: string) => `/poll/${id}`,
  ANALYTICS: '/dashboard/analytics',
} as const;
