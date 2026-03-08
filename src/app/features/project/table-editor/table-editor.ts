import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import {
  NgOatTable,
  NgOatPagination,
  NgOatButton,
  NgOatBadge,
  NgOatSearchInput,
  NgOatSeparator,
  NgOatSidebarComponent,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';
import { DatabaseTable } from '../../../core/models/table.model';

@Component({
  selector: 'app-table-editor',
  imports: [
    NgOatTable,
    NgOatPagination,
    NgOatButton,
    NgOatBadge,
    NgOatSearchInput,
    NgOatSeparator,
    NgOatSidebarComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-oat-sidebar mode="fixed" [initialOpen]="true">
      <aside data-sidebar>
        <div class="flex items-center justify-between px-3 py-3 border-b">
          <span class="text-semibold">Tables</span>
          <ng-oat-button btnStyle="ghost" size="small" [icon]="true" ariaLabel="New table">
            <sb-icon name="plus" [size]="14" />
          </ng-oat-button>
        </div>
        <div class="px-3 pt-2 pb-1 text-lighter uppercase text-xs">public</div>
        @for (table of data.tables(); track table.id) {
          <button
            class="flex items-center gap-2 px-3 py-1 w-full text-light rounded-sm bg-transparent border-0 text-left text-sm"
            [style.font-weight]="selectedTable()?.id === table.id ? '600' : '400'"
            (click)="selectTable(table)"
          >
            <sb-icon name="table" [size]="14" />
            <span class="flex-1">{{ table.name }}</span>
            <span class="text-lighter">{{ table.rowCount }}</span>
          </button>
        }
      </aside>

      <main class="flex flex-col flex-1">
        @if (selectedTable(); as table) {
          <div class="flex items-center justify-between px-4 py-3 gap-3">
            <div class="flex items-center gap-2">
              <h2 class="text-semibold text-regular m-0">{{ table.name }}</h2>
              <ng-oat-badge variant="secondary">{{ table.rowCount }} rows</ng-oat-badge>
              <ng-oat-badge variant="outline">{{ data.formatBytes(table.sizeBytes) }}</ng-oat-badge>
            </div>
            <div class="hstack gap-2">
              <ng-oat-search-input placeholder="Filter rows..." [(value)]="filterQuery" />
              <ng-oat-button btnStyle="outline">
                <sb-icon name="plus" [size]="14" /> Insert row
              </ng-oat-button>
              <ng-oat-button btnStyle="outline">
                <sb-icon name="plus" [size]="14" /> Insert column
              </ng-oat-button>
            </div>
          </div>

          <ng-oat-separator />

          <div class="flex flex-wrap border-b gap-2 px-1 py-2">
            @for (col of table.columns; track col.name) {
              <span class="flex items-center gap-1 py-1 rounded-sm text-xs">
                <span>{{ col.name }}</span>
                <span class="text-lighter">{{ col.type }}</span>
                @if (col.isPrimary) {
                  <sb-icon name="key" [size]="12" />
                }
              </span>
            }
          </div>

          <ng-oat-table
            [columns]="tableColumns()"
            [data]="tableRows()"
            [striped]="true"
            [scrollX]="true"
          />

          <div class="center py-4">
            <ng-oat-pagination
              [totalPages]="5"
              [currentPage]="currentPage()"
              (pageChange)="currentPage.set($event)"
            />
          </div>
        }
      </main>
    </ng-oat-sidebar>
  `,
})
export class TableEditorPage {
  readonly data = inject(MockDataService);
  readonly selectedTable = signal<DatabaseTable | null>(null);
  readonly filterQuery = signal('');
  readonly currentPage = signal(1);

  readonly tableColumns = computed(() => {
    const table = this.selectedTable();
    if (!table) return [];
    return table.columns.map((col) => ({
      key: col.name,
      label: col.name,
      width: col.name === 'id' && table.name === 'users' ? '350px' : undefined,
    }));
  });

  readonly tableRows = computed(() => {
    const table = this.selectedTable();
    if (!table) return [];
    return this.data.getRowsForTable(table.name);
  });

  constructor() {
    const tables = this.data.tables();
    if (tables.length) {
      this.selectedTable.set(tables[0]);
    }
  }

  selectTable(table: DatabaseTable) {
    this.selectedTable.set(table);
    this.currentPage.set(1);
  }
}
