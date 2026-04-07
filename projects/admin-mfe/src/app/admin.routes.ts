import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { authGuard } from '@shared-lib';

/**
 * Admin MFE Routes — exposed via Native Federation
 *
 * federation.config.ts:
 *   exposes: { './routes': './projects/admin-mfe/src/app/admin.routes.ts' }
 *
 * Shell loads with:
 *   loadRemoteModule('admin-mfe', './routes').then(m => m.ADMIN_ROUTES)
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
              loadRemoteModule('reports-mfe', './routes').then(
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
