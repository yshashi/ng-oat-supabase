import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import {
  NgOatCard,
  NgOatCardHeader,
  NgOatInput,
  NgOatButton,
  NgOatBadge,
  NgOatTabsComponent,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-settings-api',
  imports: [
    NgOatCard,
    NgOatCardHeader,
    NgOatInput,
    NgOatButton,
    NgOatBadge,
    NgOatTabsComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mx-auto p-6">
      <h1 class="mb-6">API Settings</h1>

      <ng-oat-card class="mb-4">
        <ng-oat-card-header>
          <h3>Project URL</h3>
        </ng-oat-card-header>
        <div class="vstack">
          <span class="text-light"
            >A RESTful endpoint for querying and managing your database.</span
          >
          <ng-oat-input [value]="projectUrl" [readonly]="true" />
        </div>
      </ng-oat-card>

      <ng-oat-card class="mb-4">
        <ng-oat-card-header>
          <div class="flex items-center justify-between w-full">
            <h3>Project API Keys</h3>
          </div>
        </ng-oat-card-header>

        <ng-oat-tabs [tabs]="['anon (public)', 'service_role (secret)']">
          <div role="tabpanel">
            <div class="vstack py-3">
              <span class="text-light"
                >This key is safe to use in a browser if Row Level Security is enabled.</span
              >
              <ng-oat-input [value]="anonKey()" [readonly]="true" />
              <div class="flex gap-2">
                <ng-oat-button btnStyle="outline" size="small">
                  <sb-icon name="copy" [size]="14" />
                  Copy
                </ng-oat-button>
                <ng-oat-button btnStyle="ghost" size="small">Reveal</ng-oat-button>
              </div>
            </div>
          </div>
          <div role="tabpanel">
            <div class="vstack py-3">
              <div class="flex items-center gap-2">
                <ng-oat-badge variant="secondary">Secret</ng-oat-badge>
                <span class="text-light"
                  >This key has the ability to bypass Row Level Security. Never use it in the
                  browser.</span
                >
              </div>
              <ng-oat-input [value]="serviceKey()" [readonly]="true" type="password" />
              <div class="flex gap-2">
                <ng-oat-button btnStyle="outline" size="small">
                  <sb-icon name="copy" [size]="14" />
                  Copy
                </ng-oat-button>
                <ng-oat-button btnStyle="ghost" size="small">Reveal</ng-oat-button>
              </div>
            </div>
          </div>
        </ng-oat-tabs>
      </ng-oat-card>

      <ng-oat-card>
        <ng-oat-card-header>
          <h3>JWT Settings</h3>
        </ng-oat-card-header>
        <div class="vstack gap-3">
          <ng-oat-input
            label="JWT Secret"
            value="super-secret-jwt-token-with-at-least-32-characters"
            [readonly]="true"
            type="password"
          />
          <span class="text-lighter">Used to decode your JWTs. Keep this secret.</span>
        </div>
      </ng-oat-card>
    </div>
  `,
})
export class SettingsApiPage {
  readonly data = inject(MockDataService);

  readonly projectUrl = `https://${this.data.currentProject().ref}.supabase.co`;
  readonly anonKey = signal(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InByb2plY3QiLCJyb2xlIjoiYW5vbiJ9...',
  );
  readonly serviceKey = signal(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InByb2plY3QiLCJyb2xlIjoic2VydmljZV9yb2xlIn0...',
  );
}
