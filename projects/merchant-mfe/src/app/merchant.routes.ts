import { Routes } from '@angular/router';
import { authGuard } from '@shared-lib';

/**
 * Merchant MFE Routes — exposed via Native Federation
 *
 * federation.config.ts:
 *   exposes: { './routes': './projects/merchant-mfe/src/app/merchant.routes.ts' }
 *
 * Shell loads with:
 *   loadRemoteModule('merchant-mfe', './routes').then(m => m.MERCHANT_ROUTES)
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
