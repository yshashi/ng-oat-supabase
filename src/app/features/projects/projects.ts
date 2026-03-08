import { Component, ChangeDetectionStrategy, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import {
  NgOatCard,
  NgOatCardHeader,
  NgOatCardFooter,
  NgOatBadge,
  NgOatButton,
  NgOatDialogComponent,
  NgOatInput,
  NgOatSelect,
  NgOatSearchInput,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../shared/icons/sb-icons';
import { MockDataService } from '../../core/services/mock-data.service';

@Component({
  selector: 'app-projects',
  imports: [
    NgOatCard,
    NgOatCardHeader,
    NgOatCardFooter,
    NgOatBadge,
    NgOatButton,
    NgOatDialogComponent,
    NgOatInput,
    NgOatSelect,
    NgOatSearchInput,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="p-6">
      <div class="flex items-center justify-between mb-5">
        <h1 class="text-semibold">Your projects</h1>
        <ng-oat-button (clicked)="newProjectDialog().showModal()">
          <sb-icon name="plus" [size]="16" />
          New project
        </ng-oat-button>
      </div>

      <div class="mb-6 max-w-sm">
        <ng-oat-search-input placeholder="Search projects..." [(value)]="searchQuery" />
      </div>

      <div class="grid cols-3 gap-4">
        @for (project of data.projects(); track project.id) {
          <ng-oat-card class="cursor-pointer" (click)="openProject(project.ref)">
            <ng-oat-card-header>
              <div class="flex items-center justify-between w-full">
                <span class="text-semibold">{{ project.name }}</span>
                <ng-oat-badge [variant]="project.status === 'active' ? 'success' : 'secondary'">
                  {{ project.status }}
                </ng-oat-badge>
              </div>
            </ng-oat-card-header>
            <div class="flex flex-col gap-1">
              <span class="text-light text-sm">{{ project.regionFlag }} {{ project.region }}</span>
              <span class="text-mono text-lighter text-truncate text-xs">{{
                project.databaseHost
              }}</span>
            </div>
            <ng-oat-card-footer>
              <div class="flex items-center justify-between w-full">
                <ng-oat-badge variant="outline">{{ project.plan }}</ng-oat-badge>
                <span class="text-lighter text-xs">{{ data.formatDate(project.createdAt) }}</span>
              </div>
            </ng-oat-card-footer>
          </ng-oat-card>
        }

        <div
          class="flex flex-col items-center justify-center gap-2 rounded border text-light p-8 cursor-pointer"
          (click)="newProjectDialog().showModal()"
        >
          <sb-icon name="plus" [size]="24" />
          <span>New project</span>
        </div>
      </div>
    </div>

    <ng-oat-dialog #newProjectDialog1>
      <h2 header>Create a new project</h2>
      <div class="flex flex-col gap-4">
        <ng-oat-input
          label="Project name"
          placeholder="My awesome project"
          [(value)]="newProjectName"
        />
        <ng-oat-input
          label="Database password"
          type="password"
          placeholder="Choose a strong password"
          [(value)]="newProjectPassword"
        />
        <ng-oat-select label="Region" [options]="regionOptions" [(value)]="newProjectRegion" />
        <ng-oat-select label="Plan" [options]="planOptions" [(value)]="newProjectPlan" />
      </div>
      <div footer class="flex justify-end gap-2">
        <ng-oat-button btnStyle="ghost" (clicked)="newProjectDialog().close()"
          >Cancel</ng-oat-button
        >
        <ng-oat-button (clicked)="newProjectDialog().close()">Create project</ng-oat-button>
      </div>
    </ng-oat-dialog>
  `,
})
export class ProjectsPage {
  readonly data = inject(MockDataService);
  private readonly router = inject(Router);

  readonly newProjectDialog = viewChild.required<NgOatDialogComponent>('newProjectDialog1');

  readonly searchQuery = signal('');
  readonly newProjectName = signal('');
  readonly newProjectPassword = signal('');
  readonly newProjectRegion = signal('us-east-1');
  readonly newProjectPlan = signal('free');

  readonly regionOptions = [
    { label: '🇺🇸 US East (N. Virginia)', value: 'us-east-1' },
    { label: '🇺🇸 US West (Oregon)', value: 'us-west-2' },
    { label: '🇮🇪 EU West (Ireland)', value: 'eu-west-1' },
    { label: '🇸🇬 Asia Pacific (Singapore)', value: 'ap-southeast-1' },
    { label: '🇯🇵 Asia Pacific (Tokyo)', value: 'ap-northeast-1' },
    { label: '🇦🇺 Australia (Sydney)', value: 'ap-southeast-2' },
  ];

  readonly planOptions = [
    { label: 'Free — 0$/mo', value: 'free' },
    { label: 'Pro — $25/mo', value: 'pro' },
    { label: 'Team — $599/mo', value: 'team' },
  ];

  openProject(ref: string) {
    this.data.currentProjectRef.set(ref);
    this.router.navigate(['/project', ref, 'editor']);
  }
}
