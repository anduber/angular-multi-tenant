import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest } from 'rxjs';
import { take } from 'rxjs/operators';
import { selectTenantType } from '../../core/store/tenant/tenant.selectors';
import { selectUserRole } from '../../core/store/auth/auth.selectors';
import { TenantType } from '../../core/models/tenant.model';
import { UserRole } from '../../core/models/auth.model';
import { NavigationActions } from '../../core/store/navigation/navigation.actions';

@Component({
  selector: 'app-role-router',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="role-router">
      <div class="spinner"></div>
      <p>Resolving workspace...</p>
    </div>
  `,
  styles: [`
    .role-router {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: #0f172a;
      color: #94a3b8;
      gap: 1.5rem;
    }

    .spinner {
      width: 48px;
      height: 48px;
      border: 3px solid #334155;
      border-top-color: #4F46E5;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    p {
      font-size: 1rem;
      margin: 0;
    }
  `],
})
export class RoleRouterComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);

  ngOnInit(): void {
    combineLatest([
      this.store.select(selectTenantType),
      this.store.select(selectUserRole),
    ])
      .pipe(take(1))
      .subscribe(([tenantType, userRole]) => {
        if (!tenantType || !userRole) {
          this.router.navigate(['/tenant-selection']);
          return;
        }

        const targetRoute = this.resolveRoute(tenantType, userRole);
        const tenantSlug =
          tenantType === TenantType.MERCHANT ? 'merchant' : 'master-admin';

        this.store.dispatch(
          NavigationActions.loadNavigation({ tenantSlug })
        );
        this.store.dispatch(
          NavigationActions.setActiveRoute({ route: targetRoute })
        );

        this.router.navigate([targetRoute]);
      });
  }

  private resolveRoute(tenantType: TenantType, _userRole: UserRole): string {
    switch (tenantType) {
      case TenantType.MERCHANT:
        return '/merchant/workspace';
      case TenantType.ADMIN:
        return '/master-admin/workspace';
      default:
        return '/tenant-selection';
    }
  }
}
