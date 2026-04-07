import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TenantState } from './tenant.reducer';
import { TenantType } from '../../models/tenant.model';

export const selectTenantState = createFeatureSelector<TenantState>('tenant');

export const selectSelectedTenant = createSelector(
  selectTenantState,
  (state) => state.selectedTenant
);

export const selectTenantType = createSelector(
  selectTenantState,
  (state) => state.tenantType
);

export const selectAvailableTenants = createSelector(
  selectTenantState,
  (state) => state.availableTenants
);

export const selectTenantLoading = createSelector(
  selectTenantState,
  (state) => state.loading
);

export const selectIsMerchant = createSelector(
  selectTenantType,
  (type) => type === TenantType.MERCHANT
);

export const selectIsAdmin = createSelector(
  selectTenantType,
  (type) => type === TenantType.ADMIN
);

export const selectTenantSlug = createSelector(
  selectSelectedTenant,
  (tenant) => tenant?.slug ?? null
);
