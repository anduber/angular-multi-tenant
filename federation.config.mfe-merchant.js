/**
 * Federation Configuration — Merchant MFE
 *
 * In production, each MFE is a separate Angular application with its own build.
 * This config demonstrates how the Merchant MFE would expose its routes.
 *
 * Usage:
 *   ng add @angular-architects/native-federation --project mfe-merchant --port 4201 --type remote
 */

const { withNativeFederation, share } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'mfe-merchant',

  exposes: {
    './routes': './src/app/mfe/merchant/merchant.routes.ts',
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
