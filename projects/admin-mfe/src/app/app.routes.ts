import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'workspace'
  },
  {
    path: 'workspace',
    loadComponent: () => import('./workspace/workspace.component').then((m) => m.WorkspaceComponent)
  }
];
