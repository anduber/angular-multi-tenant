import { createReducer, on } from '@ngrx/store';
import { NavigationState } from '../../models/navigation.model';
import { NavigationActions } from './navigation.actions';

export const initialNavigationState: NavigationState = {
  items: [],
  activeRoute: '',
  sidebarCollapsed: false,
  loading: false,
};

export const navigationReducer = createReducer(
  initialNavigationState,

  on(NavigationActions.loadNavigation, (state) => ({
    ...state,
    loading: true,
  })),

  on(NavigationActions.loadNavigationSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false,
  })),

  on(NavigationActions.setActiveRoute, (state, { route }) => ({
    ...state,
    activeRoute: route,
  })),

  on(NavigationActions.toggleSidebar, (state) => ({
    ...state,
    sidebarCollapsed: !state.sidebarCollapsed,
  })),

  on(NavigationActions.setSidebarCollapsed, (state, { collapsed }) => ({
    ...state,
    sidebarCollapsed: collapsed,
  })),

  on(NavigationActions.clearNavigation, () => ({
    ...initialNavigationState,
  }))
);
