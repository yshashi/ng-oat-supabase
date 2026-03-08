import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import {
  NgOatToolbar,
  NgOatButton,
  NgOatAvatar,
  NgOatDropdownComponent,
  NgOatDropdown,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../shared/icons/sb-icons';
import { MockDataService } from '../core/services/mock-data.service';

@Component({
  selector: 'app-dashboard-layout',
  imports: [
    RouterOutlet,
    RouterLink,
    NgOatToolbar,
    NgOatButton,
    NgOatAvatar,
    NgOatDropdownComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-oat-toolbar [fixed]="true" color="default">
      <a toolbarStart routerLink="/projects" class="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 109 113" fill="none">
          <path
            d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
            fill="url(#paint0_linear)"
          />
          <path
            d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z"
            fill="url(#paint1_linear)"
            fill-opacity="0.2"
          />
          <path
            d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.041L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"
            fill="#3ECF8E"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="53.9738"
              y1="54.974"
              x2="94.1635"
              y2="71.8295"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#249361" />
              <stop offset="1" stop-color="#3ECF8E" />
            </linearGradient>
            <linearGradient
              id="paint1_linear"
              x1="36.1558"
              y1="30.578"
              x2="54.4844"
              y2="65.0806"
              gradientUnits="userSpaceOnUse"
            >
              <stop />
              <stop offset="1" stop-opacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <span class="text-semibold">Supabase</span>
      </a>

      <div toolbarEnd class="flex items-center gap-1">
        <ng-oat-button btnStyle="ghost" size="small" [icon]="true" ariaLabel="Search">
          <sb-icon name="search" [size]="16" />
        </ng-oat-button>

        <ng-oat-dropdown>
          <button trigger class="ghost bg-transparent">
            {{ data.organization().name }}
            <sb-icon name="chevron-down" [size]="14" />
          </button>
          <button role="menuitem">Default Organization</button>
          <button role="menuitem">New organization</button>
        </ng-oat-dropdown>

        <ng-oat-dropdown>
          <button trigger class="ghost p-0 bg-transparent">
            <ng-oat-avatar alt="User" size="sm" />
          </button>
          <button role="menuitem" routerLink="/projects">Your projects</button>
          <button role="menuitem">Account preferences</button>
          <button role="menuitem" routerLink="/sign-in">Sign out</button>
        </ng-oat-dropdown>
      </div>
    </ng-oat-toolbar>

    <div class="mt-12 container">
      <router-outlet />
    </div>
  `,
})
export class DashboardLayout {
  readonly data = inject(MockDataService);
}
