import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { tenantTypeGuard } from './core/guards/tenant-type.guard';
import { TenantType } from './core/models/tenant.model';

/**
 * Shell Application Routes
 *
 * Flow:
 * 1. / → redirects to /tenant-selection
 * 2. /tenant-selection → TenantSelectionComponent (user picks MERCHANT or ADMIN)
 * 3. /role-router → RoleRouterComponent (reads store, navigates to correct MFE)
 * 4. /merchant/** → loads merchant-mfe via Native Federation
 * 5. /master-admin/** → loads admin-mfe via Native Federation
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
      loadRemoteModule('merchant-mfe', './routes').then(
        (m) => m.MERCHANT_ROUTES
      ),
  },
  {
    path: 'master-admin',
    canActivate: [tenantTypeGuard(TenantType.ADMIN)],
    loadChildren: () =>
      loadRemoteModule('admin-mfe', './routes').then(
        (m) => m.ADMIN_ROUTES
      ),
  },
  {
    path: '**',
    redirectTo: 'tenant-selection',
  },
];
