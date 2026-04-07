import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { NavigationItem } from '../../models/navigation.model';

export const NavigationActions = createActionGroup({
  source: 'Navigation',
  events: {
    'Load Navigation': props<{ tenantSlug: string }>(),
    'Load Navigation Success': props<{ items: NavigationItem[] }>(),
    'Set Active Route': props<{ route: string }>(),
    'Toggle Sidebar': emptyProps(),
    'Set Sidebar Collapsed': props<{ collapsed: boolean }>(),
    'Clear Navigation': emptyProps(),
  },
});
