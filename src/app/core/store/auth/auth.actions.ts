import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { AuthUser } from '../../models/auth.model';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    'Login': props<{ tenantSlug: string }>(),
    'Login Success': props<{ user: AuthUser; token: string }>(),
    'Login Failure': props<{ error: string }>(),
    'Logout': emptyProps(),
    'Logout Success': emptyProps(),
    'Set User': props<{ user: AuthUser }>(),
    'Clear Error': emptyProps(),
  },
});
