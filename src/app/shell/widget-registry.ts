import { Type } from '@angular/core';

import { DashboardWidget } from './dashboard-widget.component';
import { TableWidget } from './table-widget.component';

export const widgetRegistry: Record<string, Type<unknown>> = {
  'widget-1': DashboardWidget,
  'widget-2': TableWidget
};
