import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AVAILABLE_TENANTS, Tenant, TenantType } from '../../core/models/tenant.model';
import { MOCK_USERS, AuthUser } from '../../core/models/auth.model';
import { TenantActions } from '../../core/store/tenant/tenant.actions';
import { AuthActions } from '../../core/store/auth/auth.actions';

@Component({
  selector: 'app-tenant-selection',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tenant-selection-page">
      <div class="tenant-selection-container">
        <div class="tenant-selection-header">
          <div class="logo-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="10" fill="#4F46E5"/>
              <path d="M12 20L18 26L28 14" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h1>Multi-Tenant Platform</h1>
          <p class="subtitle">Select your workspace to continue</p>
        </div>

        <div class="tenant-cards">
          @for (tenant of tenants; track tenant.id) {
            <button
              class="tenant-card"
              [class.merchant]="tenant.type === TenantType.MERCHANT"
              [class.admin]="tenant.type === TenantType.ADMIN"
              (click)="selectTenant(tenant)"
            >
              <div class="card-icon">
                @if (tenant.type === TenantType.MERCHANT) {
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                    <polyline points="9,22 9,12 15,12 15,22"/>
                  </svg>
                } @else {
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                }
              </div>
              <h2>{{ tenant.name }}</h2>
              <p class="card-desc">
                @if (tenant.type === TenantType.MERCHANT) {
                  Manage your store, orders, and products
                } @else {
                  Platform administration and system management
                }
              </p>
              <span class="card-badge">{{ tenant.type }}</span>
            </button>
          }
        </div>

        <p class="footer-text">Enterprise Micro-Frontend Architecture Demo</p>
      </div>
    </div>
  `,
  styles: [`
    .tenant-selection-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
      padding: 2rem;
    }

    .tenant-selection-container {
      text-align: center;
      max-width: 700px;
      width: 100%;
    }

    .tenant-selection-header {
      margin-bottom: 3rem;
    }

    .logo-icon {
      margin-bottom: 1.5rem;
      display: inline-block;
    }

    h1 {
      font-size: 2rem;
      font-weight: 700;
      color: #f1f5f9;
      margin: 0 0 0.5rem 0;
      letter-spacing: -0.025em;
    }

    .subtitle {
      color: #94a3b8;
      font-size: 1.05rem;
      margin: 0;
    }

    .tenant-cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }

    .tenant-card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 2.5rem 2rem;
      cursor: pointer;
      transition: all 0.2s ease;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      font-family: inherit;
    }

    .tenant-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    }

    .tenant-card.merchant:hover {
      border-color: #4F46E5;
      background: #1e293b;
      box-shadow: 0 20px 40px rgba(79, 70, 229, 0.15);
    }

    .tenant-card.admin:hover {
      border-color: #0EA5E9;
      background: #1e293b;
      box-shadow: 0 20px 40px rgba(14, 165, 233, 0.15);
    }

    .card-icon {
      color: #94a3b8;
      margin-bottom: 0.5rem;
    }

    .tenant-card.merchant:hover .card-icon { color: #818CF8; }
    .tenant-card.admin:hover .card-icon { color: #38BDF8; }

    .tenant-card h2 {
      font-size: 1.25rem;
      font-weight: 600;
      color: #f1f5f9;
      margin: 0;
    }

    .card-desc {
      color: #94a3b8;
      font-size: 0.875rem;
      line-height: 1.5;
      margin: 0;
    }

    .card-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-top: 0.5rem;
    }

    .tenant-card.merchant .card-badge {
      background: rgba(79, 70, 229, 0.15);
      color: #818CF8;
    }

    .tenant-card.admin .card-badge {
      background: rgba(14, 165, 233, 0.15);
      color: #38BDF8;
    }

    .footer-text {
      color: #475569;
      font-size: 0.8rem;
      margin: 0;
    }

    @media (max-width: 600px) {
      .tenant-cards {
        grid-template-columns: 1fr;
      }
    }
  `],
})
export class TenantSelectionComponent implements OnInit {
  protected readonly tenants = AVAILABLE_TENANTS;
  protected readonly TenantType = TenantType;

  private readonly store = inject(Store);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.store.dispatch(
      TenantActions.loadTenantsSuccess({ tenants: AVAILABLE_TENANTS })
    );
  }

  selectTenant(tenant: Tenant): void {
    this.store.dispatch(TenantActions.selectTenant({ tenant }));

    const mockUser: AuthUser =
      tenant.type === TenantType.MERCHANT
        ? MOCK_USERS['merchant']
        : MOCK_USERS['admin'];

    this.store.dispatch(
      AuthActions.loginSuccess({ user: mockUser, token: 'mock-jwt-token-' + tenant.slug })
    );

    this.router.navigate(['/role-router']);
  }
}
