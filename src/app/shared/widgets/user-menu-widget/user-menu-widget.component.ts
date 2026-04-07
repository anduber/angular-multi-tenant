import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCurrentUser } from '../../../core/store/auth/auth.selectors';
import { AuthActions } from '../../../core/store/auth/auth.actions';
import { TenantActions } from '../../../core/store/tenant/tenant.actions';
import { NavigationActions } from '../../../core/store/navigation/navigation.actions';

@Component({
  selector: 'app-user-menu-widget',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (user$ | async; as user) {
      <div class="user-menu">
        <div class="user-info">
          <div class="user-avatar">
            {{ user.displayName.charAt(0) }}
          </div>
          <div class="user-details">
            <span class="user-name">{{ user.displayName }}</span>
            <span class="user-role">{{ user.role.replace('_', ' ') }}</span>
          </div>
        </div>
        <button class="logout-btn" (click)="logout()" title="Switch Tenant">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
            <polyline points="16,17 21,12 16,7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    }
  `,
  styles: [`
    .user-menu {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      background: linear-gradient(135deg, #4F46E5, #7C3AED);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.85rem;
    }

    .user-details {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-size: 0.85rem;
      font-weight: 600;
      color: #e2e8f0;
    }

    .user-role {
      font-size: 0.7rem;
      color: #94a3b8;
      text-transform: capitalize;
    }

    .logout-btn {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: 1px solid #334155;
      border-radius: 8px;
      color: #94a3b8;
      cursor: pointer;
      transition: all 0.15s;
      padding: 0;
    }

    .logout-btn:hover {
      background: #334155;
      color: #e2e8f0;
    }
  `],
})
export class UserMenuWidgetComponent {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  protected readonly user$ = this.store.select(selectCurrentUser);

  logout(): void {
    this.store.dispatch(AuthActions.logoutSuccess());
    this.store.dispatch(TenantActions.clearTenant());
    this.store.dispatch(NavigationActions.clearNavigation());
    this.router.navigate(['/tenant-selection']);
  }
}
