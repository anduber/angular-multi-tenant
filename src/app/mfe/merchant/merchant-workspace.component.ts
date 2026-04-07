import { Component } from '@angular/core';
import { DynamicLayoutComponent } from '../../shared/dynamic-layout/dynamic-layout.component';

@Component({
  selector: 'app-merchant-workspace',
  standalone: true,
  imports: [DynamicLayoutComponent],
  template: `
    <!-- <app-dynamic-layout layoutSlug="merchant-workspace"></app-dynamic-layout> -->
  `,
})
export class MerchantWorkspaceComponent {}
