import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NgOatTable, NgOatButton, NgOatBadge, NgOatTabsComponent } from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-database-tables',
  imports: [NgOatTable, NgOatButton, NgOatBadge, NgOatTabsComponent, SbIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mx-auto py-6">
      <div class="mb-5">
        <h1 class="text-semibold">Database</h1>
      </div>

      <ng-oat-tabs [tabs]="['Tables', 'Triggers', 'Functions', 'Extensions', 'Roles']">
        <div role="tabpanel">
          <div class="flex items-center justify-between py-3">
            <ng-oat-badge variant="secondary">{{ data.tables().length }} tables</ng-oat-badge>
            <ng-oat-button btnStyle="outline" size="small">
              <sb-icon name="plus" [size]="14" /> Create a new table
            </ng-oat-button>
          </div>

          <ng-oat-table
            [columns]="tableColumns"
            [data]="tableData()"
            [striped]="true"
            [clickable]="true"
            (rowClick)="onTableClick($event)"
          />
        </div>

        <div role="tabpanel">
          <div
            class="flex flex-col items-center justify-center py-16 text-lighter text-center gap-2"
          >
            <sb-icon name="zap" [size]="32" />
            <h3 class="text-semibold mt-2">Database Triggers</h3>
            <p class="text-light mb-3 max-w-md">
              Triggers allow you to run SQL code before or after an event on a table.
            </p>
            <ng-oat-button btnStyle="outline">Create a new trigger</ng-oat-button>
          </div>
        </div>

        <div role="tabpanel">
          <div
            class="flex flex-col items-center justify-center py-16 text-lighter text-center gap-2"
          >
            <sb-icon name="code" [size]="32" />
            <h3 class="text-semibold mt-2">Database Functions</h3>
            <p class="text-light mb-3 max-w-md">
              Create and manage Postgres functions for your project.
            </p>
            <ng-oat-button btnStyle="outline">Create a new function</ng-oat-button>
          </div>
        </div>

        <div role="tabpanel" class="py-3">
          @for (ext of extensions; track ext.name) {
            <div class="flex items-center justify-between px-4 py-3 border-b">
              <div>
                <span class="text-semibold block">{{ ext.name }}</span>
                <span class="text-lighter block mt-1 text-xs">{{ ext.description }}</span>
              </div>
              <ng-oat-badge [variant]="ext.enabled ? 'success' : 'secondary'">
                {{ ext.enabled ? 'Enabled' : 'Disabled' }}
              </ng-oat-badge>
            </div>
          }
        </div>

        <div role="tabpanel">
          <div
            class="flex flex-col items-center justify-center py-16 text-lighter text-center gap-2"
          >
            <sb-icon name="users" [size]="32" />
            <h3 class="text-semibold mt-2">Database Roles</h3>
            <p class="text-light">Manage roles and their permissions for your database.</p>
          </div>
        </div>
      </ng-oat-tabs>
    </div>
  `,
})
export class DatabaseTablesPage {
  readonly data = inject(MockDataService);
  private readonly router = inject(Router);

  readonly tableColumns = [
    { key: 'name', label: 'Name' },
    { key: 'schema', label: 'Schema' },
    { key: 'rowCount', label: 'Rows (est.)' },
    { key: 'size', label: 'Size' },
    { key: 'columns', label: 'Columns' },
  ];

  readonly tableData = () =>
    this.data.tables().map((t) => ({
      ...t,
      size: this.data.formatBytes(t.sizeBytes),
      columns: t.columns.length,
    }));

  readonly extensions = [
    {
      name: 'uuid-ossp',
      description: 'Generate universally unique identifiers (UUIDs)',
      enabled: true,
    },
    { name: 'pgcrypto', description: 'Cryptographic functions', enabled: true },
    { name: 'pgjwt', description: 'JSON Web Token API for PostgreSQL', enabled: true },
    {
      name: 'pg_stat_statements',
      description: 'Track planning and execution statistics',
      enabled: false,
    },
    { name: 'plpgsql', description: 'PL/pgSQL procedural language', enabled: true },
    {
      name: 'postgis',
      description: 'PostGIS geometry and geography spatial types',
      enabled: false,
    },
    { name: 'http', description: 'HTTP client for PostgreSQL', enabled: false },
  ];

  onTableClick(row: Record<string, unknown>) {
    const project = this.data.currentProject();
    this.router.navigate(['/project', project.ref, 'editor']);
  }
}
