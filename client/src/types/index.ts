// Re-export shared types
export * from '@polling-platform/shared-types';

// Client-specific types
export interface NavItem {
  label: string;
  path: string;
  icon?: React.ComponentType;
}

export interface Theme {
  mode: 'light' | 'dark' | 'system';
}
