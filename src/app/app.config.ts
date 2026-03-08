import { provideNgOatTheme } from '@letsprogram/ng-oat';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideNgOatTheme({
      tokens: {
        '--oat-background': '#171717',
        '--oat-foreground': '#ededed',
        '--oat-card': '#1c1c1c',
        '--oat-card-foreground': '#ededed',
        '--oat-primary': '#3ecf8e',
        '--oat-primary-foreground': '#171717',
        '--oat-secondary': '#232323',
        '--oat-secondary-foreground': '#ededed',
        '--oat-muted': '#2a2a2a',
        '--oat-muted-foreground': '#8f8f8f',
        '--oat-faint': '#1f1f1f',
        '--oat-faint-foreground': '#666666',
        '--oat-accent': 'hsl(0deg 0% 18% /1)',
        '--oat-danger': '#ef4444',
        '--oat-danger-foreground': '#ffffff',
        '--oat-success': '#3ecf8e',
        '--oat-success-foreground': '#171717',
        '--oat-warning': '#f0a030',
        '--oat-warning-foreground': '#171717',
        '--oat-border': '#2e2e2e',
        '--oat-input': '#2e2e2e',
        '--oat-ring': '#3ecf8e',
        '--oat-radius-medium': '0.375rem',
        '--oat-font-sans': "'Inter', system-ui, sans-serif",
      },
    }),
  ],
};
