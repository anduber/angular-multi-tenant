export enum TenantType {
  MERCHANT = 'MERCHANT',
  ADMIN = 'ADMIN',
}

export interface Tenant {
  id: string;
  name: string;
  type: TenantType;
  slug: string;
}

export const AVAILABLE_TENANTS: Tenant[] = [
  {
    id: 'tenant-merchant-001',
    name: 'Merchant Portal',
    type: TenantType.MERCHANT,
    slug: 'merchant',
  },
  {
    id: 'tenant-admin-001',
    name: 'Master Admin',
    type: TenantType.ADMIN,
    slug: 'master-admin',
  },
];
