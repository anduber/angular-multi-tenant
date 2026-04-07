import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Reports Wrapper — loads the reports-mfe via Native Federation.
 * In standalone mode (admin-mfe running alone), falls back to a placeholder.
 */
@Component({
  selector: 'app-reports-wrapper',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="reports-wrapper">
      <router-outlet></router-outlet>
    </div>
  `,
})
export class ReportsWrapperComponent {}
