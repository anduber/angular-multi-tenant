import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { TenantType } from '../models/tenant.model';
import { selectTenantType } from '../store/tenant/tenant.selectors';

export function tenantTypeGuard(allowedType: TenantType): CanActivateFn {
  return () => {
    const store = inject(Store);
    const router = inject(Router);

    return store.select(selectTenantType).pipe(
      take(1),
      map((currentType) => {
        if (currentType === allowedType) {
          return true;
        }

        if (currentType === null) {
          return router.createUrlTree(['/tenant-selection']);
        }

        const redirectPath =
          currentType === TenantType.MERCHANT ? '/merchant' : '/master-admin';
        return router.createUrlTree([redirectPath]);
      })
    );
  };
}
