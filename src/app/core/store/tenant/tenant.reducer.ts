import { createReducer, on } from '@ngrx/store';
import { Tenant, TenantType } from '../../models/tenant.model';
import { TenantActions } from './tenant.actions';

export interface TenantState {
  selectedTenant: Tenant | null;
  tenantType: TenantType | null;
  availableTenants: Tenant[];
  loading: boolean;
}

export const initialTenantState: TenantState = {
  selectedTenant: null,
  tenantType: null,
  availableTenants: [],
  loading: false,
};

export const tenantReducer = createReducer(
  initialTenantState,

  on(TenantActions.selectTenant, (state, { tenant }) => ({
    ...state,
    selectedTenant: tenant,
    tenantType: tenant.type,
  })),

  on(TenantActions.setTenantType, (state, { tenantType }) => ({
    ...state,
    tenantType,
  })),

  on(TenantActions.clearTenant, () => ({
    ...initialTenantState,
  })),

  on(TenantActions.loadTenants, (state) => ({
    ...state,
    loading: true,
  })),

  on(TenantActions.loadTenantsSuccess, (state, { tenants }) => ({
    ...state,
    availableTenants: tenants,
    loading: false,
  }))
);
