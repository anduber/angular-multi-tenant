import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'tenant-selection'
  },
  {
    path: 'tenant-selection',
    loadComponent: () => import('./shell/tenant-selection/tenant-selection.component').then((m) => m.TenantSelectionComponent)
  },
  {
    path: 'role-router',
    loadComponent: () => import('./shell/role-router/role-router.component').then((m) => m.RoleRouterComponent)
  },
  {
    path: 'merchant',
    loadChildren: () => import('./shell/merchant-remote.routes').then((m) => m.MERCHANT_REMOTE_ROUTES)
  },
  {
    path: 'master-admin',
    loadChildren: () => import('./shell/admin-remote.routes').then((m) => m.ADMIN_REMOTE_ROUTES)
  },
  {
    path: '**',
    redirectTo: 'tenant-selection'
  }
];
