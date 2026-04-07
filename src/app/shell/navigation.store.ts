import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NavigationStore {
  private readonly lastRouteSignal = signal<string | null>(null);
  readonly lastRoute = computed(() => this.lastRouteSignal());

  setLastRoute(route: string): void {
    this.lastRouteSignal.set(route);
  }
}
