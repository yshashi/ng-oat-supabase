import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import {
  NgOatTable,
  NgOatPagination,
  NgOatButton,
  NgOatBadge,
  NgOatSearchInput,
  NgOatTabsComponent,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-auth-users',
  imports: [
    NgOatTable,
    NgOatPagination,
    NgOatButton,
    NgOatBadge,
    NgOatSearchInput,
    NgOatTabsComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mx-auto p-6">
      <div class="mb-5">
        <h1 class="text-semibold">Authentication</h1>
      </div>

      <ng-oat-tabs [tabs]="['Users', 'Policies', 'Providers', 'Rate Limits']">
        <div role="tabpanel">
          <div class="flex items-center justify-between py-3 gap-3">
            <ng-oat-search-input placeholder="Search by email..." [(value)]="searchQuery" />
            <ng-oat-button btnStyle="outline" size="small">
              <sb-icon name="plus" [size]="14" /> Add user
            </ng-oat-button>
          </div>

          <ng-oat-table
            [columns]="userColumns"
            [data]="filteredUsers()"
            [striped]="true"
            [scrollX]="true"
          />

          <div class="flex items-center justify-between py-3">
            <span class="text-light text-sm"
              >Showing {{ filteredUsers().length }} of {{ data.authUsers().length }} users</span
            >
            <ng-oat-pagination
              [totalPages]="4"
              [currentPage]="currentPage()"
              (pageChange)="currentPage.set($event)"
            />
          </div>
        </div>

        <div role="tabpanel">
          <div
            class="flex flex-col items-center justify-center py-16 text-lighter text-center gap-2"
          >
            <sb-icon name="lock" [size]="32" />
            <h3 class="text-semibold mt-2">Row Level Security</h3>
            <p class="text-light mb-3 max-w-md">
              RLS policies control access to rows in your database tables.
            </p>
            <ng-oat-button btnStyle="outline">Create a new policy</ng-oat-button>
          </div>
        </div>

        <div role="tabpanel" class="py-3">
          @for (provider of providers; track provider.name) {
            <div class="flex items-center justify-between px-4 py-3 border-b">
              <span>{{ provider.name }}</span>
              <ng-oat-badge [variant]="provider.enabled ? 'success' : 'secondary'">
                {{ provider.enabled ? 'Enabled' : 'Disabled' }}
              </ng-oat-badge>
            </div>
          }
        </div>

        <div role="tabpanel">
          <div
            class="flex flex-col items-center justify-center py-16 text-lighter text-center gap-2"
          >
            <sb-icon name="zap" [size]="32" />
            <h3 class="text-semibold mt-2">Rate Limits</h3>
            <p class="text-light">Configure rate limits for authentication endpoints.</p>
          </div>
        </div>
      </ng-oat-tabs>
    </div>
  `,
})
export class AuthUsersPage {
  readonly data = inject(MockDataService);
  readonly searchQuery = signal('');
  readonly currentPage = signal(1);

  readonly userColumns = [
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'provider', label: 'Provider' },
    {
      key: 'createdAt',
      label: 'Created',
      render: (_v: unknown, row: Record<string, unknown>) =>
        this.data.formatDate(row['createdAt'] as string),
    },
    {
      key: 'lastSignIn',
      label: 'Last Sign In',
      render: (_v: unknown, row: Record<string, unknown>) =>
        this.data.formatDateTime(row['lastSignIn'] as string),
    },
    { key: 'id', label: 'UID', width: '120px' },
  ];

  readonly filteredUsers = computed(() => {
    const q = this.searchQuery().toLowerCase();
    const users = this.data.authUsers();
    if (!q) return users;
    return users.filter((u) => u.email.toLowerCase().includes(q));
  });

  readonly providers = [
    { name: 'Email', enabled: true },
    { name: 'Phone', enabled: false },
    { name: 'GitHub', enabled: true },
    { name: 'Google', enabled: true },
    { name: 'Apple', enabled: false },
    { name: 'Azure', enabled: false },
    { name: 'Discord', enabled: false },
    { name: 'Facebook', enabled: false },
    { name: 'Slack', enabled: false },
    { name: 'Twitter', enabled: false },
  ];
}
