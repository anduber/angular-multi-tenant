import { Routes } from '@angular/router';

/**
 * Nested Reports MFE Routes
 *
 * This demonstrates a micro-frontend loaded INSIDE another micro-frontend.
 * In production, this would be a separate federated remote:
 *
 *   loadRemoteModule({ remoteName: 'mfe-reports', exposedModule: './routes' })
 *
 * The Admin MFE loads this as a child route, demonstrating MFE-in-MFE composition.
 */
export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./reports.component').then((m) => m.ReportsMfeComponent),
  },
];
