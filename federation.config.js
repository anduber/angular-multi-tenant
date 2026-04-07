/**
 * Federation Configuration — Shell Application
 *
 * This file demonstrates how the shell would be configured with
 * @angular-architects/native-federation in a production deployment.
 *
 * Usage:
 *   ng add @angular-architects/native-federation --project shell --port 4200 --type host
 *
 * The shell acts as the HOST that consumes remote MFEs.
 */

const { withNativeFederation, share } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'shell',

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
