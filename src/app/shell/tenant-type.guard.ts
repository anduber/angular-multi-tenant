import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { TenantStore } from './tenant.store';

export const tenantTypeGuard: CanActivateFn = (route) => {
  const tenantStore = inject(TenantStore);
  const router = inject(Router);
  const expectedTenant = route.data['tenant'] as 'MERCHANT' | 'ADMIN' | undefined;
  const currentTenant = tenantStore.tenant();

  if (!expectedTenant || currentTenant === expectedTenant) {
    return true;
  }

  return router.parseUrl('/tenant-selection');
};
