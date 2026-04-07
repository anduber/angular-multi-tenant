const {
  withNativeFederation,
  share,
} = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'merchant-mfe',

  exposes: {
    './routes': './projects/merchant-mfe/src/app/merchant.routes.ts',
  },

  shared: share({
    '@angular/core': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/common': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/router': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@angular/platform-browser': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    '@ngrx/store': { singleton: true, strictVersion: true, requiredVersion: 'auto' },
    rxjs: { singleton: true, strictVersion: true, requiredVersion: 'auto' },
  }),

  skip: ['@angular-architects/native-federation'],
});
