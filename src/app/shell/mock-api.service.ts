import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { LayoutDefinition } from './models';

@Injectable({ providedIn: 'root' })
export class MockApiService {
  fetchLayout(layoutSlug: string): Observable<LayoutDefinition> {
    const layouts: Record<string, LayoutDefinition> = {
      merchantWorkspace: {
        layoutSlug: 'merchantWorkspace',
        regions: {
          header: ['logo', 'user-menu'],
          sidebar: ['nav-menu'],
          content: ['widget-1', 'widget-2', 'nested-mfe'],
          footer: ['footer-info']
        }
      },
      adminWorkspace: {
        layoutSlug: 'adminWorkspace',
        regions: {
          header: ['logo', 'user-menu'],
          sidebar: ['nav-menu'],
          content: ['widget-1', 'widget-2', 'nested-mfe'],
          footer: ['footer-info']
        }
      }
    };

    return of(layouts[layoutSlug] ?? layouts['merchantWorkspace']).pipe(delay(300));
  }

  fetchWidgetData(widgetId: string): Observable<{ title: string; value: string }> {
    const data: Record<string, { title: string; value: string }> = {
      'widget-1': { title: 'Dashboard', value: '42 active tasks' },
      'widget-2': { title: 'Table', value: '12 rows loaded' }
    };

    return of(data[widgetId] ?? { title: widgetId, value: 'No data' }).pipe(delay(250));
  }
}
