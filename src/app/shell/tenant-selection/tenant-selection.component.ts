import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthStore } from '../auth.store';
import { TenantStore } from '../tenant.store';

@Component({
  selector: 'app-tenant-selection',
  template: `
    <section class="panel">
      <h1>Tenant Selection</h1>
      <button type="button" (click)="select('MERCHANT')">Merchant</button>
      <button type="button" (click)="select('ADMIN')">Admin</button>
    </section>
  `
})
export class TenantSelectionComponent {
  private readonly tenantStore = inject(TenantStore);
  private readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  select(tenant: 'MERCHANT' | 'ADMIN'): void {
    this.tenantStore.setTenant(tenant);
    this.authStore.setSession(tenant === 'MERCHANT' ? 'merchant-user' : 'admin-user');
    this.router.navigate(['/role-router']);
  }
}
