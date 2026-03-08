import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import {
  NgOatTable,
  NgOatButton,
  NgOatBadge,
  NgOatTextarea,
  NgOatTabsComponent,
  NgOatSeparator,
  NgOatSidebarComponent,
} from '@letsprogram/ng-oat';
import { SbIcon } from '../../../shared/icons/sb-icons';
import { MockDataService } from '../../../core/services/mock-data.service';

interface SavedQuery {
  name: string;
  sql: string;
}

@Component({
  selector: 'app-sql-editor',
  imports: [
    NgOatTable,
    NgOatButton,
    NgOatBadge,
    NgOatTextarea,
    NgOatTabsComponent,
    NgOatSeparator,
    NgOatSidebarComponent,
    SbIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-oat-sidebar mode="fixed" [initialOpen]="true">
      <aside data-sidebar>
        <div class="flex items-center justify-between px-3 py-3 border-b">
          <span class="text-semibold text-xs">SQL Snippets</span>
          <ng-oat-button btnStyle="ghost" size="small" [icon]="true" ariaLabel="New query">
            <sb-icon name="plus" [size]="14" />
          </ng-oat-button>
        </div>
        @for (q of savedQueries; track q.name) {
          <button
            class="flex items-center gap-2 px-3 py-1 w-full text-light rounded-sm bg-transparent border-0 text-left text-xs"
            [class.text-semibold]="query() === q.sql"
            (click)="loadQuery(q)"
          >
            <sb-icon name="terminal" [size]="14" />
            <span>{{ q.name }}</span>
          </button>
        }
      </aside>

      <main class="flex flex-col flex-1">
        <div class="flex items-center justify-between px-4 py-3">
          <h2 class="text-semibold m-0 text-regular">New query</h2>
          <div class="flex items-center gap-2">
            @if (ran()) {
              <ng-oat-badge variant="success">{{ executionTime() }}ms</ng-oat-badge>
            }
            <ng-oat-button (clicked)="runQuery()">
              <sb-icon name="play" [size]="14" />
              Run
            </ng-oat-button>
          </div>
        </div>

        <div class="px-4">
          <ng-oat-textarea placeholder="-- Write your SQL here..." [rows]="10" [(value)]="query" />
        </div>

        <ng-oat-separator />

        <ng-oat-tabs [tabs]="['Results', 'Messages']">
          <div>
            @if (ran()) {
              <div class="px-4 py-2">
                <ng-oat-badge variant="secondary">{{ resultData().length }} rows returned</ng-oat-badge>
              </div>
              <ng-oat-table
                [columns]="resultColumns()"
                [data]="resultData()"
                [striped]="true"
                [scrollX]="true"
              />
            } @else {
              <div class="center py-8 text-lighter">
                <p>Run a query to see results</p>
              </div>
            }
          </div>
          <div>
            @if (ran()) {
              <pre class="px-4 py-3 font-mono text-sm text-light m-0">
Query executed successfully in {{ executionTime() }}ms.
{{ resultData().length }} rows returned.</pre>
            } @else {
              <p class="center py-8 text-lighter">No messages</p>
            }
          </div>
        </ng-oat-tabs>
      </main>
    </ng-oat-sidebar>
  `,
})
export class SqlEditorPage {
  private readonly data = inject(MockDataService);

  readonly query = signal('SELECT * FROM users LIMIT 10;');
  readonly ran = signal(false);
  readonly executionTime = signal(0);

  readonly resultColumns = signal([
    { key: 'id', label: 'id', width: '280px' },
    { key: 'email', label: 'email' },
    { key: 'full_name', label: 'full_name' },
    { key: 'created_at', label: 'created_at' },
  ]);

  readonly resultData = signal<Record<string, unknown>[]>([]);

  readonly savedQueries: SavedQuery[] = [
    { name: 'List all users', sql: 'SELECT * FROM users LIMIT 10;' },
    { name: 'Count posts', sql: 'SELECT COUNT(*) as total FROM posts;' },
    {
      name: 'Active users',
      sql: "SELECT * FROM users WHERE updated_at > now() - interval '30 days';",
    },
    { name: 'Create index', sql: 'CREATE INDEX idx_posts_author ON posts(author_id);' },
    {
      name: 'Table sizes',
      sql: "SELECT table_name, pg_total_relation_size(table_name::text) as size FROM information_schema.tables WHERE table_schema = 'public';",
    },
  ];

  loadQuery(q: SavedQuery) {
    this.query.set(q.sql);
    this.ran.set(false);
  }

  runQuery() {
    this.executionTime.set(Math.floor(Math.random() * 50) + 5);
    this.resultData.set(this.data.userRows().slice(0, 10));
    this.ran.set(true);
  }
}
