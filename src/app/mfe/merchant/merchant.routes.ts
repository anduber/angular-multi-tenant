import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

/**
 * Merchant MFE Routes
 *
 * In production with @angular-architects/native-federation, these routes
 * would be exposed via federation.config.js:
 *
 *   exposes: {
 *     './routes': './src/app/mfe/merchant/merchant.routes.ts'
 *   }
 *
 * The shell loads them with:
 *   loadRemoteModule({ remoteName: 'mfe-merchant', exposedModule: './routes' })
 */
export const MERCHANT_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'workspace',
        loadComponent: () =>
          import('./merchant-workspace.component').then(
            (m) => m.MerchantWorkspaceComponent
          ),
      },
      {
        path: '',
        redirectTo: 'workspace',
        pathMatch: 'full',
      },
    ],
  },
];
