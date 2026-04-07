import { Type } from '@angular/core';
import { DashboardWidgetComponent } from './dashboard-widget/dashboard-widget.component';
import { TableWidgetComponent } from './table-widget/table-widget.component';
import { LogoWidgetComponent } from './logo-widget/logo-widget.component';
import { UserMenuWidgetComponent } from './user-menu-widget/user-menu-widget.component';
import { NavMenuWidgetComponent } from './nav-menu-widget/nav-menu-widget.component';
import { FooterInfoWidgetComponent } from './footer-info-widget/footer-info-widget.component';

export const WIDGET_REGISTRY: Record<string, Type<unknown>> = {
  'widget-1': DashboardWidgetComponent,
  'widget-2': TableWidgetComponent,
  'logo': LogoWidgetComponent,
  'user-menu': UserMenuWidgetComponent,
  'nav-menu': NavMenuWidgetComponent,
  'footer-info': FooterInfoWidgetComponent,
};

export function resolveWidget(widgetId: string): Type<unknown> | null {
  return WIDGET_REGISTRY[widgetId] ?? null;
}
