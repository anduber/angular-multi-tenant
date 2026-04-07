export type TenantType = 'MERCHANT' | 'ADMIN';
export type UserRole = 'merchant-user' | 'admin-user';

export interface TenantState {
  tenant: TenantType | null;
}

export interface AuthState {
  role: UserRole | null;
  authenticated: boolean;
}

export interface NavigationState {
  lastRoute: string | null;
}

export interface LayoutRegion {
  header: string[];
  sidebar: string[];
  content: string[];
  footer: string[];
}

export interface LayoutDefinition {
  layoutSlug: string;
  regions: LayoutRegion;
}
