import { Routes } from '@angular/router';

import { authGuard } from './auth.guard';
import { tenantTypeGuard } from './tenant-type.guard';

export const MERCHANT_REMOTE_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard, tenantTypeGuard],
    data: { tenant: 'MERCHANT' },
    loadChildren: () => import('../../../projects/merchant-mfe/src/app/app.routes').then((m) => m.routes)
  }
];
