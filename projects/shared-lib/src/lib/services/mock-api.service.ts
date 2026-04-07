import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { LayoutConfig } from '../models/layout.model';
import { NavigationItem } from '../models/navigation.model';
import { TenantType } from '../models/tenant.model';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  private readonly layouts: Record<string, LayoutConfig> = {
    'merchant-workspace': {
      slug: 'merchant-workspace',
      name: 'Merchant Workspace',
      regions: {
        header: ['logo', 'user-menu'],
        sidebar: ['nav-menu'],
        content: ['widget-1', 'widget-2','logo'],
        footer: ['footer-info'],
      },
    },
    'admin-workspace': {
      slug: 'admin-workspace',
      name: 'Admin Workspace',
      regions: {
        header: ['logo', 'user-menu'],
        sidebar: ['nav-menu'],
        content: ['widget-1', 'widget-2', 'nested-mfe'],
        footer: ['footer-info'],
      },
    },
  };

  private readonly navigationConfigs: Record<string, NavigationItem[]> = {
    merchant: [
      {
        id: 'nav-dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        route: '/merchant/workspace',
      },
      {
        id: 'nav-orders',
        label: 'Orders',
        icon: 'shopping_cart',
        route: '/merchant/workspace/orders',
      },
      {
        id: 'nav-products',
        label: 'Products',
        icon: 'inventory',
        route: '/merchant/workspace/products',
      },
      {
        id: 'nav-analytics',
        label: 'Analytics',
        icon: 'bar_chart',
        route: '/merchant/workspace/analytics',
      },
      {
        id: 'nav-settings',
        label: 'Settings',
        icon: 'settings',
        route: '/merchant/workspace/settings',
      },
    ],
    'master-admin': [
      {
        id: 'nav-dashboard',
        label: 'Dashboard',
        icon: 'dashboard',
        route: '/master-admin/workspace',
      },
      {
        id: 'nav-tenants',
        label: 'Tenant Management',
        icon: 'business',
        route: '/master-admin/workspace/tenants',
      },
      {
        id: 'nav-users',
        label: 'User Management',
        icon: 'people',
        route: '/master-admin/workspace/users',
      },
      {
        id: 'nav-reports',
        label: 'Reports',
        icon: 'assessment',
        route: '/master-admin/workspace/reports',
      },
      {
        id: 'nav-system',
        label: 'System Config',
        icon: 'tune',
        route: '/master-admin/workspace/system',
      },
      {
        id: 'nav-audit',
        label: 'Audit Logs',
        icon: 'history',
        route: '/master-admin/workspace/audit',
      },
    ],
  };

  fetchLayout(slug: string): Observable<LayoutConfig> {
    const layout = this.layouts[slug];
    if (!layout) {
      return of({
        slug,
        name: 'Default Layout',
        regions: {
          header: ['logo', 'user-menu'],
          sidebar: ['nav-menu'],
          content: ['widget-1'],
          footer: ['footer-info'],
        },
      }).pipe(delay(300));
    }
    return of(layout).pipe(delay(300));
  }

  fetchNavigation(tenantSlug: string): Observable<NavigationItem[]> {
    const items = this.navigationConfigs[tenantSlug] ?? [];
    return of(items).pipe(delay(200));
  }

  fetchDashboardData(): Observable<DashboardData> {
    return of({
      totalRevenue: 125430,
      totalOrders: 1284,
      activeUsers: 342,
      conversionRate: 3.24,
      revenueChart: [
        { month: 'Jan', value: 12000 },
        { month: 'Feb', value: 15000 },
        { month: 'Mar', value: 18000 },
        { month: 'Apr', value: 14000 },
        { month: 'May', value: 22000 },
        { month: 'Jun', value: 19000 },
      ],
    }).pipe(delay(400));
  }

  fetchTableData(): Observable<TableRow[]> {
    return of([
      {
        id: 'ORD-001',
        customer: 'Acme Corp',
        amount: 2450.0,
        status: 'Completed',
        date: '2026-04-01',
      },
      {
        id: 'ORD-002',
        customer: 'Globex Inc',
        amount: 1830.5,
        status: 'Pending',
        date: '2026-04-02',
      },
      {
        id: 'ORD-003',
        customer: 'Initech LLC',
        amount: 3200.0,
        status: 'Processing',
        date: '2026-04-03',
      },
      {
        id: 'ORD-004',
        customer: 'Umbrella Co',
        amount: 980.75,
        status: 'Completed',
        date: '2026-04-04',
      },
      {
        id: 'ORD-005',
        customer: 'Stark Ind',
        amount: 5600.0,
        status: 'Completed',
        date: '2026-04-05',
      },
      {
        id: 'ORD-006',
        customer: 'Wayne Ent',
        amount: 4100.25,
        status: 'Pending',
        date: '2026-04-06',
      },
      {
        id: 'ORD-007',
        customer: 'Oscorp',
        amount: 1570.0,
        status: 'Processing',
        date: '2026-04-07',
      },
      {
        id: 'ORD-008',
        customer: 'LexCorp',
        amount: 8900.0,
        status: 'Completed',
        date: '2026-04-07',
      },
    ]).pipe(delay(500));
  }

  fetchReportsData(): Observable<ReportItem[]> {
    return of([
      {
        id: 'RPT-001',
        name: 'Monthly Revenue',
        type: 'Financial',
        generatedAt: '2026-04-01T10:00:00Z',
        status: 'Ready',
      },
      {
        id: 'RPT-002',
        name: 'User Activity',
        type: 'Analytics',
        generatedAt: '2026-04-02T14:30:00Z',
        status: 'Ready',
      },
      {
        id: 'RPT-003',
        name: 'System Health',
        type: 'Technical',
        generatedAt: '2026-04-03T08:00:00Z',
        status: 'Processing',
      },
    ]).pipe(delay(350));
  }

  getTenantType(slug: string): TenantType {
    return slug === 'merchant' || slug === 'merchant-workspace'
      ? TenantType.MERCHANT
      : TenantType.ADMIN;
  }
}

export interface DashboardData {
  totalRevenue: number;
  totalOrders: number;
  activeUsers: number;
  conversionRate: number;
  revenueChart: { month: string; value: number }[];
}

export interface TableRow {
  id: string;
  customer: string;
  amount: number;
  status: string;
  date: string;
}

export interface ReportItem {
  id: string;
  name: string;
  type: string;
  generatedAt: string;
  status: string;
}
