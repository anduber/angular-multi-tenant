import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { NavigationItem } from '../../../core/models/navigation.model';
import { selectNavigationItems } from '../../../core/store/navigation/navigation.selectors';
import { selectTenantSlug } from '../../../core/store/tenant/tenant.selectors';
import { MockApiService } from '../../../core/services/mock-api.service';
import { NavigationActions } from '../../../core/store/navigation/navigation.actions';

@Component({
  selector: 'app-nav-menu-widget',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="nav-menu">
      @if (navItems$ | async; as items) {
        @for (item of items; track item.id) {
          <a
            class="nav-item"
            [routerLink]="item.route"
            routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: item.id === 'nav-dashboard' }"
            (click)="setActive(item.route)"
          >
            <span class="nav-icon">{{ getIconSymbol(item.icon) }}</span>
            <span class="nav-label">{{ item.label }}</span>
          </a>
        }
      }
    </nav>
  `,
  styles: [`
    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      padding: 0.5rem 0;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.625rem 1rem;
      color: #94a3b8;
      text-decoration: none;
      border-radius: 8px;
      font-size: 0.875rem;
      font-weight: 500;
      transition: all 0.15s;
      margin: 0 0.75rem;
    }

    .nav-item:hover {
      background: rgba(255,255,255,0.05);
      color: #e2e8f0;
    }

    .nav-item.active {
      background: rgba(79,70,229,0.15);
      color: #818cf8;
    }

    .nav-icon {
      font-size: 1.1rem;
      width: 24px;
      text-align: center;
      flex-shrink: 0;
    }

    .nav-label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `],
})
export class NavMenuWidgetComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private readonly apiService = inject(MockApiService);

  navItems$: Observable<NavigationItem[]> = of([]);

  private readonly iconMap: Record<string, string> = {
    dashboard: '\u25A0',
    shopping_cart: '\u{1F6D2}',
    inventory: '\u{1F4E6}',
    bar_chart: '\u{1F4CA}',
    settings: '\u2699',
    business: '\u{1F3E2}',
    people: '\u{1F465}',
    assessment: '\u{1F4CB}',
    tune: '\u2630',
    history: '\u{1F552}',
  };

  ngOnInit(): void {
    this.navItems$ = this.store.select(selectTenantSlug).pipe(
      switchMap((slug) => {
        if (!slug) return of([]);
        return this.store.select(selectNavigationItems).pipe(
          switchMap((items) => {
            if (items.length > 0) return of(items);
            return this.apiService.fetchNavigation(slug);
          })
        );
      })
    );

    this.store
      .select(selectTenantSlug)
      .subscribe((slug) => {
        if (slug) {
          this.apiService.fetchNavigation(slug).subscribe((items) => {
            this.store.dispatch(
              NavigationActions.loadNavigationSuccess({ items })
            );
          });
        }
      });
  }

  setActive(route: string): void {
    this.store.dispatch(NavigationActions.setActiveRoute({ route }));
  }

  getIconSymbol(icon: string): string {
    return this.iconMap[icon] ?? '\u25CF';
  }
}
