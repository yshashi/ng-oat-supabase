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
        '--oat-background': 'light-dark(#f8f9fa, #171717)',
        '--oat-foreground': 'light-dark(#1c1c1c, #ededed)',
        '--oat-card': 'light-dark(#ffffff, #1c1c1c)',
        '--oat-card-foreground': 'light-dark(#1c1c1c, #ededed)',
        '--oat-primary': '#3ecf8e',
        '--oat-primary-foreground': 'light-dark(#ffffff, #171717)',
        '--oat-secondary': 'light-dark(#f1f3f5, #232323)',
        '--oat-secondary-foreground': 'light-dark(#1c1c1c, #ededed)',
        '--oat-muted': 'light-dark(#eceef0, #2a2a2a)',
        '--oat-muted-foreground': 'light-dark(#687076, #8f8f8f)',
        '--oat-faint': 'light-dark(#f8f9fa, #1f1f1f)',
        '--oat-faint-foreground': 'light-dark(#889096, #666666)',
        '--oat-accent': 'light-dark(#f1f3f5, hsl(0deg 0% 18% / 1))',
        '--oat-danger': 'light-dark(#e5484d, #ef4444)',
        '--oat-danger-foreground': '#ffffff',
        '--oat-success': '#3ecf8e',
        '--oat-success-foreground': 'light-dark(#ffffff, #171717)',
        '--oat-warning': 'light-dark(#e5930a, #f0a030)',
        '--oat-warning-foreground': 'light-dark(#ffffff, #171717)',
        '--oat-border': 'light-dark(#dfe3e6, #2e2e2e)',
        '--oat-input': 'light-dark(#dfe3e6, #2e2e2e)',
        '--oat-ring': '#3ecf8e',
        '--oat-radius-medium': '0.375rem',
        '--oat-font-sans': "'Inter', system-ui, sans-serif",
      },
    }),
  ],
};
