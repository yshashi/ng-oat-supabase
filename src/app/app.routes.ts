import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  {
    path: 'sign-in',
    loadComponent: () => import('./features/auth/sign-in').then((m) => m.SignInPage),
  },
  {
    path: 'projects',
    loadComponent: () => import('./layouts/dashboard-layout').then((m) => m.DashboardLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/projects/projects').then((m) => m.ProjectsPage),
      },
    ],
  },
  {
    path: 'project/:ref',
    loadComponent: () => import('./layouts/project-layout').then((m) => m.ProjectLayout),
    children: [
      { path: '', redirectTo: 'editor', pathMatch: 'full' },
      {
        path: 'editor',
        loadComponent: () =>
          import('./features/project/table-editor/table-editor').then((m) => m.TableEditorPage),
      },
      {
        path: 'sql',
        loadComponent: () =>
          import('./features/project/sql-editor/sql-editor').then((m) => m.SqlEditorPage),
      },
      {
        path: 'auth/users',
        loadComponent: () =>
          import('./features/project/auth/auth-users').then((m) => m.AuthUsersPage),
      },
      {
        path: 'database/tables',
        loadComponent: () =>
          import('./features/project/database/database-tables').then((m) => m.DatabaseTablesPage),
      },
      {
        path: 'storage',
        loadComponent: () =>
          import('./features/project/storage/storage').then((m) => m.StoragePage),
      },
      {
        path: 'settings/general',
        loadComponent: () =>
          import('./features/project/settings/settings-general').then((m) => m.SettingsGeneralPage),
      },
      {
        path: 'settings/api',
        loadComponent: () =>
          import('./features/project/settings/settings-api').then((m) => m.SettingsApiPage),
      },
      {
        path: 'pdf-viewer',
        loadComponent: () =>
          import('./features/project/pdf-viewer/pdf-viewer').then((m) => m.PdfViewerPage),
      },
    ],
  },
  { path: '**', redirectTo: 'projects' },
];
