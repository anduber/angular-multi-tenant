import { Component } from '@angular/core';
import { DynamicLayoutComponent } from '../../shared/dynamic-layout/dynamic-layout.component';

@Component({
  selector: 'app-admin-workspace',
  standalone: true,
  imports: [DynamicLayoutComponent],
  template: `
    <app-dynamic-layout layoutSlug="admin-workspace"></app-dynamic-layout>
  `,
})
export class AdminWorkspaceComponent {}
