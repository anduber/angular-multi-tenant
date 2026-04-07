import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { MerchantMfeApp } from './app/app.component';

bootstrapApplication(MerchantMfeApp, appConfig)
  .catch((err) => console.error(err));
