import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable, map } from 'rxjs';

import { MockApiService } from './mock-api.service';
import { TaskWidgetBase } from './task-widget-base';

@Component({
  selector: 'app-dashboard-widget',
  imports: [AsyncPipe],
  template: '<section class="widget"><h3>{{ (data$ | async)?.title }}</h3><p>{{ (data$ | async)?.value }}</p></section>'
})
export class DashboardWidget extends TaskWidgetBase<{ title: string; value: string }> {
  readonly widgetId = 'widget-1';
  private readonly api = inject(MockApiService);
  readonly data$: Observable<{ title: string; value: string }> = this.load();

  load(): Observable<{ title: string; value: string }> {
    return this.api.fetchWidgetData(this.widgetId).pipe(map((data) => data));
  }
}
