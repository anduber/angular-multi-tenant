import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectSelectedTenant } from '../../../core/store/tenant/tenant.selectors';

@Component({
  selector: 'app-logo-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="logo-widget">
      <div class="logo-mark">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="#4F46E5"/>
          <path d="M10 16L14 20L22 12" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      @if (tenant$ | async; as tenant) {
        <div class="logo-text">
          <span class="logo-name">{{ tenant.name }}</span>
          <span class="logo-badge">{{ tenant.type }}</span>
        </div>
      }
    </div>
  `,
  styles: [`
    .logo-widget {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-mark { flex-shrink: 0; }

    .logo-text {
      display: flex;
      flex-direction: column;
    }

    .logo-name {
      font-size: 0.95rem;
      font-weight: 700;
      color: #f1f5f9;
      letter-spacing: -0.01em;
    }

    .logo-badge {
      font-size: 0.6rem;
      color: #818cf8;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
  `],
})
export class LogoWidgetComponent {
  private readonly store = inject(Store);
  protected readonly tenant$ = this.store.select(selectSelectedTenant);
}
