/**
 * Federation Configuration — Reports MFE (Nested)
 *
 * This is a nested MFE that gets loaded INSIDE the Admin MFE,
 * demonstrating MFE-in-MFE composition.
 *
 * Usage:
 *   ng add @angular-architects/native-federation --project mfe-reports --port 4203 --type remote
 */

const { withNativeFederation, share } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe-reports',

  exposes: {
    './routes': './src/app/mfe/nested/reports/reports.routes.ts',
  },

  shared: {
    ...share({
      '@angular/core': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      '@angular/common': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      '@angular/router': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      '@ngrx/store': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      'rxjs': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
  ],
});
