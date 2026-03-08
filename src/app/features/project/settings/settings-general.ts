import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import {
  NgOatCard,
  NgOatCardHeader,
  NgOatCardFooter,
  NgOatInput,
  NgOatButton,
  NgOatSeparator,
  NgOatBadge,
} from '@letsprogram/ng-oat';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-settings-general',
  imports: [
    NgOatCard,
    NgOatCardHeader,
    NgOatCardFooter,
    NgOatInput,
    NgOatButton,
    NgOatSeparator,
    NgOatBadge,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mx-auto p-6">
      <h1 class="mb-6">General Settings</h1>

      <ng-oat-card class="mb-4">
        <ng-oat-card-header>
          <h3>Project Name</h3>
        </ng-oat-card-header>
        <ng-oat-input [value]="data.currentProject().name" placeholder="Project name" />
        <ng-oat-card-footer>
          <div class="flex justify-end">
            <ng-oat-button>Save</ng-oat-button>
          </div>
        </ng-oat-card-footer>
      </ng-oat-card>

      <ng-oat-card class="mb-4">
        <ng-oat-card-header>
          <div class="flex items-center justify-between w-full">
            <h3>Project Status</h3>
            <ng-oat-badge variant="success">Active</ng-oat-badge>
          </div>
        </ng-oat-card-header>
        <div class="flex flex-col gap-3">
          <div class="flex items-center justify-between">
            <span>Region</span>
            <span class="text-light"
              >{{ data.currentProject().regionFlag }} {{ data.currentProject().region }}</span
            >
          </div>
          <ng-oat-separator />
          <div class="flex items-center justify-between">
            <span>Plan</span>
            <ng-oat-badge variant="outline">{{ data.currentProject().plan }}</ng-oat-badge>
          </div>
          <ng-oat-separator />
          <div class="flex items-center justify-between">
            <span>Created</span>
            <span class="text-light">{{ data.formatDate(data.currentProject().createdAt) }}</span>
          </div>
        </div>
      </ng-oat-card>

      <ng-oat-card class="mb-4">
        <ng-oat-card-header>
          <h3>Danger Zone</h3>
        </ng-oat-card-header>
        <div class="flex items-center justify-between py-2">
          <div>
            <span class="text-semibold block">Pause project</span>
            <span class="text-lighter"
              >Temporarily pause this project. It can be resumed later.</span
            >
          </div>
          <ng-oat-button btnStyle="outline">Pause project</ng-oat-button>
        </div>
        <ng-oat-separator />
        <div class="flex items-center justify-between py-2">
          <div>
            <span class="text-semibold block">Delete project</span>
            <span class="text-lighter">Permanently delete this project and all its data.</span>
          </div>
          <ng-oat-button btnStyle="outline">Delete project</ng-oat-button>
        </div>
      </ng-oat-card>
    </div>
  `,
})
export class SettingsGeneralPage {
  readonly data = inject(MockDataService);
}
