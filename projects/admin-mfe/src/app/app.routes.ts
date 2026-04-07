import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./admin-workspace.component').then(
        (m) => m.AdminWorkspaceComponent
      ),
    children: [
      {
        path: 'reports',
        loadComponent: () =>
          import('./reports-wrapper.component').then(
            (m) => m.ReportsWrapperComponent
          ),
      },
    ],
  },
];
