export enum UserRole {
  MERCHANT_USER = 'MERCHANT_USER',
  MERCHANT_ADMIN = 'MERCHANT_ADMIN',
  MASTER_ADMIN = 'MASTER_ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  tenantId: string;
  displayName: string;
  avatarUrl?: string;
}

export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export const MOCK_USERS: Record<string, AuthUser> = {
  merchant: {
    id: 'user-001',
    username: 'merchant_user',
    email: 'merchant@example.com',
    role: UserRole.MERCHANT_ADMIN,
    tenantId: 'tenant-merchant-001',
    displayName: 'John Merchant',
    avatarUrl: '',
  },
  admin: {
    id: 'user-002',
    username: 'admin_user',
    email: 'admin@example.com',
    role: UserRole.MASTER_ADMIN,
    tenantId: 'tenant-admin-001',
    displayName: 'Jane Admin',
    avatarUrl: '',
  },
};
