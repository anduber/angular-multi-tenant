import { Injectable } from '@angular/core';
import { LoadRemoteModuleOptions } from '../models/federation.model';
import { Routes } from '@angular/router';

/**
 * FederationLoaderService
 *
 * In a real production environment, this service uses @angular-architects/native-federation's
 * loadRemoteModule() to fetch remote MFE bundles at runtime from different servers.
 *
 * For this monorepo demo, it simulates the same behavior using Angular's lazy loading,
 * maintaining identical API surface and architectural patterns.
 *
 * Production swap:
 *   import { loadRemoteModule } from '@angular-architects/native-federation';
 *   return loadRemoteModule({ remoteName, exposedModule });
 */
@Injectable({ providedIn: 'root' })
export class FederationLoaderService {
  private readonly remoteModuleMap: Record<
    string,
    Record<string, () => Promise<{ routes: Routes }>>
  > = {
    'mfe-merchant': {
      './routes': () =>
        import('../../mfe/merchant/merchant.routes').then((m) => ({
          routes: m.MERCHANT_ROUTES,
        })),
    },
    'mfe-admin': {
      './routes': () =>
        import('../../mfe/admin/admin.routes').then((m) => ({
          routes: m.ADMIN_ROUTES,
        })),
    },
    'mfe-reports': {
      './routes': () =>
        import('../../mfe/nested/reports/reports.routes').then((m) => ({
          routes: m.REPORTS_ROUTES,
        })),
    },
  };

  async loadRemoteModule(
    options: LoadRemoteModuleOptions
  ): Promise<{ routes: Routes }> {
    const remote = this.remoteModuleMap[options.remoteName];
    if (!remote) {
      throw new Error(`Remote "${options.remoteName}" not found in manifest`);
    }
    const moduleLoader = remote[options.exposedModule];
    if (!moduleLoader) {
      throw new Error(
        `Module "${options.exposedModule}" not exposed by "${options.remoteName}"`
      );
    }
    return moduleLoader();
  }
}
