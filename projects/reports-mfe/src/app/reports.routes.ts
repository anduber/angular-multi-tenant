import { Routes } from '@angular/router';

/**
 * Reports MFE Routes — exposed via Native Federation
 *
 * federation.config.ts:
 *   exposes: { './routes': './projects/reports-mfe/src/app/reports.routes.ts' }
 *
 * Admin MFE loads with:
 *   loadRemoteModule('reports-mfe', './routes').then(m => m.REPORTS_ROUTES)
 */
export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./reports.component').then((m) => m.ReportsMfeComponent),
  },
];
