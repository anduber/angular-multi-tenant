import { createFeatureSelector, createSelector } from '@ngrx/store';
import { NavigationState } from '../../models/navigation.model';

export const selectNavigationState =
  createFeatureSelector<NavigationState>('navigation');

export const selectNavigationItems = createSelector(
  selectNavigationState,
  (state) => state.items
);

export const selectActiveRoute = createSelector(
  selectNavigationState,
  (state) => state.activeRoute
);

export const selectSidebarCollapsed = createSelector(
  selectNavigationState,
  (state) => state.sidebarCollapsed
);

export const selectNavigationLoading = createSelector(
  selectNavigationState,
  (state) => state.loading
);
