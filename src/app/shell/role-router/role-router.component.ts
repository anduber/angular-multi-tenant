import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthStore } from '../auth.store';
import { TenantStore } from '../tenant.store';

@Component({
  selector: 'app-role-router',
  template: '<p>Routing...</p>'
})
export class RoleRouterComponent {
  private readonly tenantStore = inject(TenantStore);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  constructor() {
    const tenant = this.tenantStore.tenant();
    const role = this.authStore.role();

    if (tenant === 'MERCHANT' || role === 'merchant-user') {
      this.router.navigate(['/merchant/workspace']);
      return;
    }

    if (tenant === 'ADMIN' || role === 'admin-user') {
      this.router.navigate(['/master-admin/workspace']);
      return;
    }

    this.router.navigate(['/tenant-selection']);
  }
}
