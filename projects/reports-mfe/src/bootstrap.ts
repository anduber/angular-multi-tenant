import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ReportsMfeApp } from './app/app.component';

bootstrapApplication(ReportsMfeApp, appConfig)
  .catch((err) => console.error(err));
