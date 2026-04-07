/**
 * Federation Configuration — Admin MFE
 *
 * In production, each MFE is a separate Angular application with its own build.
 * This config demonstrates how the Admin MFE would expose its routes.
 *
 * Usage:
 *   ng add @angular-architects/native-federation --project mfe-admin --port 4202 --type remote
 */

const { withNativeFederation, share } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe-admin',

  exposes: {
    './routes': './src/app/mfe/admin/admin.routes.ts',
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
