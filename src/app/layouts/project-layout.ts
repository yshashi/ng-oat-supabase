import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, ActivatedRoute } from '@angular/router';
import {
  NgOatSidebarComponent,
  NgOatBreadcrumb,
  NgOatDropdownComponent,
  NgOatAvatar,
  NgOatSeparator,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../shared/icons/sb-icons';
import { MockDataService } from '../core/services/mock-data.service';

interface NavItem {
  icon: string;
  label: string;
  route: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-project-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgOatSidebarComponent,
    NgOatBreadcrumb,
    NgOatDropdownComponent,
    NgOatAvatar,
    NgOatSeparator,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-oat-sidebar class="gap-1" mode="fixed" [initialOpen]="true">
      <aside data-sidebar>
        <div class="flex items-center gap-2 px-3 py-3 border-b">
          <a routerLink="/projects" class="flex items-center">
            <svg width="20" height="20" viewBox="0 0 109 113" fill="none">
              <path
                d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
                fill="url(#pl0)"
              />
              <path
                d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"
                fill="#3ECF8E"
              />
              <defs>
                <linearGradient
                  id="pl0"
                  x1="53.9738"
                  y1="54.974"
                  x2="94.1635"
                  y2="71.8295"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#249361" />
                  <stop offset="1" stop-color="#3ECF8E" />
                </linearGradient>
              </defs>
            </svg>
          </a>
          <span class="text-semibold text-truncate">{{ data.currentProject().name }}</span>
        </div>

        <nav class="flex flex-col gap-1 px-2 py-2 flex-1">
          @for (item of navItems; track item.route) {
            <a
              class="flex items-center gap-2 px-2 py-1 rounded-sm text-light"
              [routerLink]="item.route"
              routerLinkActive="text-semibold"
              [class.disabled]="item.disabled"
            >
              <sb-icon [name]="item.icon" [size]="16" />
              <span>{{ item.label }}</span>
            </a>
            @if (item.label === 'SQL Editor' || item.label === 'Storage') {
              <ng-oat-separator />
            }
          }
        </nav>

        <div class="px-2 py-2 border-t">
          <ng-oat-dropdown>
            <button
              trigger
              class="flex items-center gap-2 w-full px-2 py-1 rounded-sm bg-transparent border-0 cursor-pointer"
            >
              <ng-oat-avatar alt="User" size="sm" />
              <span class="text-light text-truncate">user&#64;example.com</span>
            </button>
            <button role="menuitem" routerLink="/projects">Your projects</button>
            <button role="menuitem" routerLink="/sign-in">Sign out</button>
          </ng-oat-dropdown>
        </div>
      </aside>

      <main class="flex flex-col h-full">
        <header class="flex items-end px-4 border-b">
          <ng-oat-breadcrumb
            class="mt-3"
            style="font-size: 13px"
            [items]="breadcrumbs()"
            (navigate)="onBreadcrumb($event)"
          />
        </header>
        <div class="flex-1 overflow-auto">
          <router-outlet />
        </div>
      </main>
    </ng-oat-sidebar>
  `,
})
export class ProjectLayout {
  readonly data = inject(MockDataService);
  private readonly route = inject(ActivatedRoute);

  readonly navItems: NavItem[] = [
    { icon: 'home', label: 'Home', route: 'editor' },
    { icon: 'table', label: 'Table Editor', route: 'editor' },
    { icon: 'terminal', label: 'SQL Editor', route: 'sql' },
    { icon: 'database', label: 'Database', route: 'database/tables' },
    { icon: 'lock', label: 'Authentication', route: 'auth/users' },
    { icon: 'folder', label: 'Storage', route: 'storage' },
    { icon: 'zap', label: 'Edge Functions', route: 'editor', disabled: true },
    { icon: 'file-text', label: 'PDF Viewer', route: 'pdf-viewer' },
    { icon: 'settings', label: 'Project Settings', route: 'settings/general' },
    { icon: 'api', label: 'API Settings', route: 'settings/api' },
  ];

  readonly breadcrumbs = computed(() => {
    const project = this.data.currentProject();
    return [{ label: 'Projects', url: '/projects' }, { label: project.name }];
  });

  onBreadcrumb(item: { label: string; url?: string }) {
    // Navigation handled by breadcrumb component
  }
}
