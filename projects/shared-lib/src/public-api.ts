// Models
export * from './lib/models/tenant.model';
export * from './lib/models/auth.model';
export * from './lib/models/layout.model';
export * from './lib/models/navigation.model';
export * from './lib/models/federation.model';

// Guards
export { authGuard } from './lib/guards/auth.guard';
export { tenantTypeGuard } from './lib/guards/tenant-type.guard';

// Services
export { MockApiService } from './lib/services/mock-api.service';
export type { DashboardData, TableRow, ReportItem } from './lib/services/mock-api.service';

// Store
export * from './lib/store';
export * from './lib/store/auth/auth.actions';
export * from './lib/store/auth/auth.reducer';
export * from './lib/store/auth/auth.selectors';
export * from './lib/store/tenant/tenant.actions';
export * from './lib/store/tenant/tenant.reducer';
export * from './lib/store/tenant/tenant.selectors';
export * from './lib/store/navigation/navigation.actions';
export * from './lib/store/navigation/navigation.reducer';
export * from './lib/store/navigation/navigation.selectors';

// Dynamic Layout
export { DynamicLayoutComponent } from './lib/dynamic-layout/dynamic-layout.component';

// Widgets
export { TaskWidgetBase } from './lib/widgets/task-widget-base';
export { resolveWidget, WIDGET_REGISTRY } from './lib/widgets/widget-registry';
export { DashboardWidgetComponent } from './lib/widgets/dashboard-widget/dashboard-widget.component';
export { TableWidgetComponent } from './lib/widgets/table-widget/table-widget.component';
export { LogoWidgetComponent } from './lib/widgets/logo-widget/logo-widget.component';
export { UserMenuWidgetComponent } from './lib/widgets/user-menu-widget/user-menu-widget.component';
export { NavMenuWidgetComponent } from './lib/widgets/nav-menu-widget/nav-menu-widget.component';
export { FooterInfoWidgetComponent } from './lib/widgets/footer-info-widget/footer-info-widget.component';
