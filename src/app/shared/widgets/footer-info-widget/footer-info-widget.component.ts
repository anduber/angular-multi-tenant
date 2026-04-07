import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-info-widget',
  standalone: true,
  template: `
    <div class="footer-info">
      <span class="footer-copyright">
        &copy; 2026 Multi-Tenant Platform. All rights reserved.
      </span>
      <span class="footer-version">v1.0.0</span>
    </div>
  `,
  styles: [`
    .footer-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0;
      width: 100%;
    }

    .footer-copyright {
      color: #64748b;
      font-size: 0.75rem;
    }

    .footer-version {
      color: #475569;
      font-size: 0.7rem;
      padding: 0.15rem 0.5rem;
      background: #1e293b;
      border-radius: 4px;
    }
  `],
})
export class FooterInfoWidgetComponent {}
