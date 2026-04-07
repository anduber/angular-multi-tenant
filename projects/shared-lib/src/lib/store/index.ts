import { ActionReducerMap } from '@ngrx/store';
import { AuthState } from '../models/auth.model';
import { TenantState } from './tenant/tenant.reducer';
import { NavigationState } from '../models/navigation.model';
import { authReducer } from './auth/auth.reducer';
import { tenantReducer } from './tenant/tenant.reducer';
import { navigationReducer } from './navigation/navigation.reducer';

export interface AppState {
  auth: AuthState;
  tenant: TenantState;
  navigation: NavigationState;
}

export const appReducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  tenant: tenantReducer,
  navigation: navigationReducer,
};
