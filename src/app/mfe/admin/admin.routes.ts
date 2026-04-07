import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

/**
 * Admin MFE Routes
 *
 * In production with @angular-architects/native-federation, these routes
 * would be exposed via federation.config.js:
 *
 *   exposes: {
 *     './routes': './src/app/mfe/admin/admin.routes.ts'
 *   }
 *
 * The shell loads them with:
 *   loadRemoteModule({ remoteName: 'mfe-admin', exposedModule: './routes' })
 */
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'workspace',
        loadComponent: () =>
          import('./admin-workspace.component').then(
            (m) => m.AdminWorkspaceComponent
          ),
        children: [
          {
            path: 'reports',
            loadChildren: () =>
              import('../nested/reports/reports.routes').then(
                (m) => m.REPORTS_ROUTES
              ),
          },
        ],
      },
      {
        path: '',
        redirectTo: 'workspace',
        pathMatch: 'full',
      },
    ],
  },
];
