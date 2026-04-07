import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./merchant-workspace.component').then(
        (m) => m.MerchantWorkspaceComponent
      ),
  },
];
