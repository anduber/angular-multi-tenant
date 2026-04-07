export interface LoadRemoteModuleOptions {
  remoteName: string;
  exposedModule: string;
}

export interface FederationManifest {
  [remoteName: string]: {
    remoteEntry: string;
    exposedModules: string[];
  };
}

/**
 * In production with @angular-architects/native-federation, this manifest
 * would be loaded from federation.manifest.json at runtime:
 *
 * {
 *   "mfe-merchant": "http://localhost:4201/remoteEntry.js",
 *   "mfe-admin": "http://localhost:4202/remoteEntry.js",
 *   "mfe-reports": "http://localhost:4203/remoteEntry.js"
 * }
 */
export const FEDERATION_MANIFEST: FederationManifest = {
  'mfe-merchant': {
    remoteEntry: 'http://localhost:4201/remoteEntry.js',
    exposedModules: ['./routes'],
  },
  'mfe-admin': {
    remoteEntry: 'http://localhost:4202/remoteEntry.js',
    exposedModules: ['./routes'],
  },
  'mfe-reports': {
    remoteEntry: 'http://localhost:4203/remoteEntry.js',
    exposedModules: ['./routes'],
  },
};
