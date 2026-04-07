import { Component } from '@angular/core';

import { DynamicLayoutComponent } from './dynamic-layout.component';

@Component({
  selector: 'app-admin-workspace',
  imports: [DynamicLayoutComponent],
  template: '<app-dynamic-layout layoutSlug="adminWorkspace" />'
})
export class AdminWorkspaceComponent {}
