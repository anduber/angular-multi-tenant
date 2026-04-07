import {
  Component,
  Input,
  OnInit,
  OnChanges,
  SimpleChanges,
  inject,
  Type,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, NgComponentOutlet } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MockApiService } from '../../core/services/mock-api.service';
import { LayoutConfig } from '../../core/models/layout.model';
import { resolveWidget } from '../widgets/widget-registry';

@Component({
  selector: 'app-dynamic-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, NgComponentOutlet],
  template: `
    <div class="dynamic-layout" [class.loading]="loading">
      @if (loading) {
        <div class="layout-loader">
          <div class="loader-spinner"></div>
          <p>Loading layout...</p>
        </div>
      } @else if (error) {
        <div class="layout-error">
          <p>Failed to load layout: {{ error }}</p>
        </div>
      } @else if (layout) {
        <!-- HEADER REGION -->
        <header class="layout-header">
          <div class="header-left">
            @for (widgetId of layout.regions.header; track widgetId; let i = $index) {
              @if (i === 0 && hasWidgetComponent(widgetId)) {
                <ng-container [ngComponentOutlet]="getWidgetComponent(widgetId)"></ng-container>
              }
            }
          </div>
          <div class="header-right">
            @for (widgetId of layout.regions.header; track widgetId; let i = $index) {
              @if (i > 0 && hasWidgetComponent(widgetId)) {
                <ng-container [ngComponentOutlet]="getWidgetComponent(widgetId)"></ng-container>
              }
            }
          </div>
        </header>

        <div class="layout-body">
          <!-- SIDEBAR REGION -->
          <aside class="layout-sidebar">
            <div class="sidebar-content">
              @for (widgetId of layout.regions.sidebar; track widgetId) {
                @if (hasWidgetComponent(widgetId)) {
                  <ng-container [ngComponentOutlet]="getWidgetComponent(widgetId)"></ng-container>
                }
              }
            </div>
          </aside>

          <!-- MAIN CONTENT AREA -->
          <main class="layout-main">
            <div class="content-area">
              @for (widgetId of layout.regions.content; track widgetId) {
                @if (widgetId === 'nested-mfe') {
                  <div class="nested-mfe-slot">
                    <router-outlet></router-outlet>
                  </div>
                } @else if (hasWidgetComponent(widgetId)) {
                  <ng-container [ngComponentOutlet]="getWidgetComponent(widgetId)"></ng-container>
                }
              }
            </div>

            <!-- FOOTER REGION -->
            <footer class="layout-footer">
              @for (widgetId of layout.regions.footer; track widgetId) {
                @if (hasWidgetComponent(widgetId)) {
                  <ng-container [ngComponentOutlet]="getWidgetComponent(widgetId)"></ng-container>
                }
              }
            </footer>
          </main>
        </div>
      }
    </div>
  `,
  styles: [`
    .dynamic-layout {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #0f172a;
    }

    .layout-loader {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      color: #94a3b8;
    }

    .loader-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #334155;
      border-top-color: #4F46E5;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin { to { transform: rotate(360deg); } }

    .layout-error {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ef4444;
    }

    /* HEADER */
    .layout-header {
      height: 64px;
      background: #0f172a;
      border-bottom: 1px solid #1e293b;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 1.5rem;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
    }

    .header-left, .header-right {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    /* BODY */
    .layout-body {
      display: flex;
      margin-top: 64px;
      min-height: calc(100vh - 64px);
    }

    /* SIDEBAR */
    .layout-sidebar {
      width: 260px;
      background: #0f172a;
      border-right: 1px solid #1e293b;
      position: fixed;
      top: 64px;
      left: 0;
      bottom: 0;
      overflow-y: auto;
      z-index: 90;
    }

    .sidebar-content {
      padding: 0.5rem 0;
    }

    /* MAIN */
    .layout-main {
      flex: 1;
      margin-left: 260px;
      display: flex;
      flex-direction: column;
      min-height: calc(100vh - 64px);
    }

    .content-area {
      flex: 1;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .nested-mfe-slot {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 1.5rem;
      min-height: 200px;
    }

    /* FOOTER */
    .layout-footer {
      padding: 1rem 1.5rem;
      border-top: 1px solid #1e293b;
      background: #0f172a;
    }

    @media (max-width: 768px) {
      .layout-sidebar { display: none; }
      .layout-main { margin-left: 0; }
    }
  `],
})
export class DynamicLayoutComponent implements OnInit, OnChanges {
  @Input() layoutSlug = '';

  private readonly apiService = inject(MockApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  layout: LayoutConfig | null = null;
  loading = true;
  error: string | null = null;

  private widgetCache = new Map<string, Type<unknown> | null>();

  ngOnInit(): void {
    this.fetchLayout();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['layoutSlug'] && !changes['layoutSlug'].firstChange) {
      this.fetchLayout();
    }
  }

  getWidgetComponent(widgetId: string): Type<unknown> | null {
    if (this.widgetCache.has(widgetId)) {
      return this.widgetCache.get(widgetId)!;
    }
    const component = resolveWidget(widgetId);
    this.widgetCache.set(widgetId, component);
    return component;
  }

  hasWidgetComponent(widgetId: string): boolean {
    return this.getWidgetComponent(widgetId) !== null;
  }

  private fetchLayout(): void {
    this.loading = true;
    this.error = null;
    this.widgetCache.clear();

    this.apiService.fetchLayout(this.layoutSlug).subscribe({
      next: (layout) => {
        this.layout = layout;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }
}
