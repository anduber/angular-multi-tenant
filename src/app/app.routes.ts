import { Routes } from '@angular/router';
import { tenantTypeGuard } from './core/guards/tenant-type.guard';
import { TenantType } from './core/models/tenant.model';

/**
 * Shell Application Routes
 *
 * Flow:
 * 1. / → redirects to /tenant-selection
 * 2. /tenant-selection → TenantSelectionComponent (user picks MERCHANT or ADMIN)
 * 3. /role-router → RoleRouterComponent (reads store, navigates to correct MFE)
 * 4. /merchant/** → loads mfe-merchant via loadRemoteModule (guarded by tenantTypeGuard)
 * 5. /master-admin/** → loads mfe-admin via loadRemoteModule (guarded by tenantTypeGuard)
 *
 * In production with @angular-architects/native-federation:
 *   loadChildren would use loadRemoteModule({ remoteName: '...', exposedModule: './routes' })
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tenant-selection',
    pathMatch: 'full',
  },
  {
    path: 'tenant-selection',
    loadComponent: () =>
      import('./shell/tenant-selection/tenant-selection.component').then(
        (m) => m.TenantSelectionComponent
      ),
  },
  {
    path: 'role-router',
    loadComponent: () =>
      import('./shell/role-router/role-router.component').then(
        (m) => m.RoleRouterComponent
      ),
  },
  {
    path: 'merchant',
    canActivate: [tenantTypeGuard(TenantType.MERCHANT)],
    loadChildren: () =>
      import('./mfe/merchant/merchant.routes').then((m) => m.MERCHANT_ROUTES),
  },
  {
    path: 'master-admin',
    canActivate: [tenantTypeGuard(TenantType.ADMIN)],
    loadChildren: () =>
      import('./mfe/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'tenant-selection',
  },
];
