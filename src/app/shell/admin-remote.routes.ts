import { Routes } from '@angular/router';

import { authGuard } from './auth.guard';
import { tenantTypeGuard } from './tenant-type.guard';

export const ADMIN_REMOTE_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard, tenantTypeGuard],
    data: { tenant: 'ADMIN' },
    loadChildren: () => import('../../../projects/admin-mfe/src/app/app.routes').then((m) => m.routes)
  }
];
