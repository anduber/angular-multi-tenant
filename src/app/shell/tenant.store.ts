import { Injectable, computed, signal } from '@angular/core';

import { TenantType } from './models';

@Injectable({ providedIn: 'root' })
export class TenantStore {
  private readonly tenantSignal = signal<TenantType | null>(null);
  readonly tenant = computed(() => this.tenantSignal());

  setTenant(tenant: TenantType): void {
    this.tenantSignal.set(tenant);
  }
}
