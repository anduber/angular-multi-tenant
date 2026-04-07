import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Tenant, TenantType } from '../../models/tenant.model';

export const TenantActions = createActionGroup({
  source: 'Tenant',
  events: {
    'Select Tenant': props<{ tenant: Tenant }>(),
    'Set Tenant Type': props<{ tenantType: TenantType }>(),
    'Clear Tenant': emptyProps(),
    'Load Tenants': emptyProps(),
    'Load Tenants Success': props<{ tenants: Tenant[] }>(),
  },
});
