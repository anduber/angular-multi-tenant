import { Component } from '@angular/core';

import { DynamicLayoutComponent } from './dynamic-layout.component';

@Component({
  selector: 'app-merchant-workspace',
  imports: [DynamicLayoutComponent],
  template: '<app-dynamic-layout layoutSlug="merchantWorkspace" />'
})
export class MerchantWorkspaceComponent {}
