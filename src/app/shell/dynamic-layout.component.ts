import { AsyncPipe, NgComponentOutlet } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges, inject } from '@angular/core';
import { Observable, of, switchMap } from 'rxjs';

import { MockApiService } from './mock-api.service';
import { LayoutDefinition } from './models';
import { widgetRegistry } from './widget-registry';

@Component({
  selector: 'app-dynamic-layout',
  imports: [AsyncPipe, NgComponentOutlet],
  template: `
    @if (layout$ | async; as layout) {
      <section class="layout-shell">
        <header class="region">
          @for (item of layout.regions.header; track item) {
            <span>{{ item }}</span>
          }
        </header>
        <aside class="region">
          @for (item of layout.regions.sidebar; track item) {
            <span>{{ item }}</span>
          }
        </aside>
        <main class="region">
          @for (item of layout.regions.content; track item) {
            @if (item === 'nested-mfe') {
              <section class="nested-mfe">Nested MFE route placeholder</section>
            } @else {
              <ng-container *ngComponentOutlet="widgetRegistry[item]"></ng-container>
            }
          }
        </main>
        <footer class="region">
          @for (item of layout.regions.footer; track item) {
            <span>{{ item }}</span>
          }
        </footer>
      </section>
    }
  `
})
export class DynamicLayoutComponent implements OnChanges {
  @Input() layoutSlug = '';

  private readonly api = inject(MockApiService);
  readonly widgetRegistry = widgetRegistry;
  layout$!: Observable<LayoutDefinition>;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['layoutSlug']) {
      this.layout$ = of(this.layoutSlug).pipe(switchMap((slug) => this.api.fetchLayout(slug)));
    }
  }
}
