import { Injectable, computed, signal } from '@angular/core';

import { UserRole } from './models';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly roleSignal = signal<UserRole | null>(null);
  private readonly authenticatedSignal = signal(false);

  readonly role = computed(() => this.roleSignal());
  readonly authenticated = computed(() => this.authenticatedSignal());

  setSession(role: UserRole): void {
    this.roleSignal.set(role);
    this.authenticatedSignal.set(true);
  }
}
