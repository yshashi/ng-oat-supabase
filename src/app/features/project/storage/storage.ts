import { Component, ChangeDetectionStrategy, inject, signal, viewChild } from '@angular/core';
import {
  NgOatTable,
  NgOatButton,
  NgOatBadge,
  NgOatSearchInput,
  NgOatProgress,
  NgOatDialogComponent,
  NgOatInput,
  NgOatSeparator,
  NgOatSidebarComponent,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';
import { StorageBucket } from '../../../core/models/user.model';

@Component({
  selector: 'app-storage',
  imports: [
    NgOatTable,
    NgOatButton,
    NgOatBadge,
    NgOatSearchInput,
    NgOatProgress,
    NgOatDialogComponent,
    NgOatInput,
    NgOatSeparator,
    NgOatSidebarComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-oat-sidebar mode="fixed" [initialOpen]="true">
      <aside data-sidebar>
        <div class="flex items-center justify-between px-3 py-3 border-b">
          <span class="text-semibold text-xs">Buckets</span>
          <ng-oat-button
            btnStyle="ghost"
            size="small"
            [icon]="true"
            ariaLabel="New bucket"
            (clicked)="newBucketDlg().showModal()"
          >
            <sb-icon name="plus" [size]="14" />
          </ng-oat-button>
        </div>
        @for (bucket of data.storageBuckets(); track bucket.id) {
          <button
            class="flex items-center bg-transparent gap-2 px-3 border-0 py-1 w-full text-light rounded-sm text-xs text-left"
            [class.text-semibold]="selectedBucket()?.id === bucket.id"
            (click)="selectBucket(bucket)"
          >
            <sb-icon name="folder" [size]="14" />
            <span class="flex-1">{{ bucket.name }}</span>
            <ng-oat-badge variant="outline" class="text-xs">
              {{ bucket.isPublic ? 'Public' : 'Private' }}
            </ng-oat-badge>
          </button>
        }

        <div class="px-3 py-3 mt-auto border-t">
          <span class="text-lighter block mb-1 text-xs">Storage used</span>
          <ng-oat-progress [value]="26" />
          <span class="text-light block mt-1 text-xs">259 MB / 1 GB</span>
        </div>
      </aside>

      <main class="flex flex-col flex-1 overflow-auto">
        @if (selectedBucket(); as bucket) {
          <div class="flex items-center justify-between px-4 py-3 gap-3">
            <div class="flex items-center gap-2">
              <h2 class="text-semibold m-0 text-regular">{{ bucket.name }}</h2>
              <ng-oat-badge variant="secondary">{{ bucket.fileCount }} files</ng-oat-badge>
              <ng-oat-badge variant="outline">{{
                data.formatBytes(bucket.sizeBytes)
              }}</ng-oat-badge>
            </div>
            <div class="flex items-center gap-2">
              <ng-oat-search-input placeholder="Search files..." [(value)]="searchQuery" />
              <ng-oat-button btnStyle="outline">
                <sb-icon name="upload" [size]="14" /> Upload files
              </ng-oat-button>
            </div>
          </div>

          <ng-oat-separator />

          <ng-oat-table
            [columns]="fileColumns"
            [data]="fileData()"
            [striped]="true"
            [scrollX]="true"
          />
        } @else {
          <div
            class="flex flex-col items-center justify-center flex-1 text-lighter text-center gap-2"
          >
            <sb-icon name="folder" [size]="40" />
            <h3 class="text-semibold mt-2">Select a bucket</h3>
            <p>Choose a storage bucket from the sidebar to browse files.</p>
          </div>
        }
      </main>
    </ng-oat-sidebar>

    <ng-oat-dialog #newBucketDlg1>
      <h2 header>Create a new bucket</h2>
      <div class="flex flex-col gap-4">
        <ng-oat-input label="Bucket name" placeholder="my-bucket" [(value)]="newBucketName" />
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            [checked]="newBucketPublic()"
            (change)="newBucketPublic.set(!newBucketPublic())"
          />
          <span>Public bucket</span>
        </label>
      </div>
      <div footer class="flex justify-end gap-2">
        <ng-oat-button btnStyle="ghost" (clicked)="newBucketDlg().close()">Cancel</ng-oat-button>
        <ng-oat-button (clicked)="newBucketDlg().close()">Create bucket</ng-oat-button>
      </div>
    </ng-oat-dialog>
  `,
})
export class StoragePage {
  readonly data = inject(MockDataService);
  readonly newBucketDlg = viewChild.required<NgOatDialogComponent>('newBucketDlg1');

  readonly selectedBucket = signal<StorageBucket | null>(null);
  readonly searchQuery = signal('');
  readonly newBucketName = signal('');
  readonly newBucketPublic = signal(false);

  readonly fileColumns = [
    { key: 'name', label: 'Name' },
    { key: 'size', label: 'Size' },
    { key: 'type', label: 'MIME Type' },
    { key: 'createdAt', label: 'Created' },
    { key: 'lastModified', label: 'Last Modified' },
  ];

  readonly fileData = () =>
    this.data.storageFiles().map((f) => ({
      ...f,
      size: this.data.formatBytes(f.size),
      createdAt: this.data.formatDate(f.createdAt),
      lastModified: this.data.formatDate(f.lastModified),
    }));

  constructor() {
    const buckets = this.data.storageBuckets();
    if (buckets.length) {
      this.selectedBucket.set(buckets[0]);
    }
  }

  selectBucket(bucket: StorageBucket) {
    this.selectedBucket.set(bucket);
  }
}
