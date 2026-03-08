import { Injectable, signal, computed } from '@angular/core';
import { Organization, Project } from '../models/project.model';
import { DatabaseTable, DbColumn, TableRow } from '../models/table.model';
import { AuthUser, StorageBucket, StorageFile } from '../models/user.model';

const ORG: Organization = {
  id: 'org_1',
  name: 'Default Organization',
  slug: 'default-org',
};

const PROJECTS: Project[] = [
  {
    id: 'proj_1',
    name: 'production-app',
    ref: 'abcdefghijklmnop',
    organization: ORG,
    region: 'US East (N. Virginia)',
    regionFlag: '🇺🇸',
    status: 'active',
    plan: 'pro',
    databaseHost: 'db.abcdefghijklmnop.supabase.co',
    anonKey:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcwOTkwMDAwMCwiZXhwIjoxNzI1NDUyMDAwfQ.mock-anon-key-signature',
    serviceRoleKey:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNzA5OTAwMDAwLCJleHAiOjE3MjU0NTIwMDB9.mock-service-key',
    jwtSecret: 'super-secret-jwt-token-with-at-least-32-characters-long',
    apiUrl: 'https://abcdefghijklmnop.supabase.co',
    createdAt: '2025-03-08T10:30:00Z',
  },
  {
    id: 'proj_2',
    name: 'staging-env',
    ref: 'qrstuvwxyz123456',
    organization: ORG,
    region: 'EU West (Ireland)',
    regionFlag: '🇮🇪',
    status: 'active',
    plan: 'free',
    databaseHost: 'db.qrstuvwxyz123456.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.staging-anon-mock',
    serviceRoleKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.staging-service-mock',
    jwtSecret: 'staging-jwt-secret-at-least-32-characters-long-here',
    apiUrl: 'https://qrstuvwxyz123456.supabase.co',
    createdAt: '2025-06-15T14:00:00Z',
  },
  {
    id: 'proj_3',
    name: 'personal-blog',
    ref: 'blog789abcdef012',
    organization: ORG,
    region: 'Asia Pacific (Singapore)',
    regionFlag: '🇸🇬',
    status: 'paused',
    plan: 'free',
    databaseHost: 'db.blog789abcdef012.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.blog-anon-mock',
    serviceRoleKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.blog-service-mock',
    jwtSecret: 'blog-jwt-secret-at-least-32-characters-long-value',
    apiUrl: 'https://blog789abcdef012.supabase.co',
    createdAt: '2025-11-20T08:45:00Z',
  },
];

function makeTables(): DatabaseTable[] {
  return [
    {
      id: 1,
      schema: 'public',
      name: 'users',
      rowCount: 1247,
      sizeBytes: 524288,
      columns: [
        {
          name: 'id',
          type: 'uuid',
          isPrimary: true,
          isNullable: false,
          defaultValue: 'gen_random_uuid()',
        },
        { name: 'email', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
        { name: 'full_name', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
        {
          name: 'avatar_url',
          type: 'text',
          isPrimary: false,
          isNullable: true,
          defaultValue: null,
        },
        {
          name: 'created_at',
          type: 'timestamptz',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'now()',
        },
        {
          name: 'updated_at',
          type: 'timestamptz',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'now()',
        },
      ],
    },
    {
      id: 2,
      schema: 'public',
      name: 'posts',
      rowCount: 3845,
      sizeBytes: 2097152,
      columns: [
        {
          name: 'id',
          type: 'bigint',
          isPrimary: true,
          isNullable: false,
          defaultValue: 'nextval()',
        },
        { name: 'title', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
        { name: 'content', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
        {
          name: 'author_id',
          type: 'uuid',
          isPrimary: false,
          isNullable: false,
          defaultValue: null,
        },
        {
          name: 'published',
          type: 'boolean',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'false',
        },
        {
          name: 'created_at',
          type: 'timestamptz',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'now()',
        },
      ],
    },
    {
      id: 3,
      schema: 'public',
      name: 'comments',
      rowCount: 8921,
      sizeBytes: 1048576,
      columns: [
        {
          name: 'id',
          type: 'bigint',
          isPrimary: true,
          isNullable: false,
          defaultValue: 'nextval()',
        },
        {
          name: 'post_id',
          type: 'bigint',
          isPrimary: false,
          isNullable: false,
          defaultValue: null,
        },
        { name: 'user_id', type: 'uuid', isPrimary: false, isNullable: false, defaultValue: null },
        { name: 'body', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
        {
          name: 'created_at',
          type: 'timestamptz',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'now()',
        },
      ],
    },
    {
      id: 4,
      schema: 'public',
      name: 'categories',
      rowCount: 24,
      sizeBytes: 16384,
      columns: [
        { name: 'id', type: 'int4', isPrimary: true, isNullable: false, defaultValue: 'nextval()' },
        { name: 'name', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
        { name: 'slug', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
        {
          name: 'description',
          type: 'text',
          isPrimary: false,
          isNullable: true,
          defaultValue: null,
        },
      ],
    },
    {
      id: 5,
      schema: 'public',
      name: 'profiles',
      rowCount: 1247,
      sizeBytes: 262144,
      columns: [
        { name: 'id', type: 'uuid', isPrimary: true, isNullable: false, defaultValue: null },
        { name: 'username', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
        { name: 'website', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
        { name: 'bio', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
        {
          name: 'updated_at',
          type: 'timestamptz',
          isPrimary: false,
          isNullable: false,
          defaultValue: 'now()',
        },
      ],
    },
  ];
}

const USER_NAMES = [
  'Alice Johnson',
  'Bob Smith',
  'Charlie Chen',
  'Diana Patel',
  'Eve Williams',
  'Frank Miller',
  'Grace Lee',
  'Hank Wilson',
  'Ivy Thompson',
  'Jack Brown',
  'Karen Davis',
  'Leo Garcia',
  'Mia Martinez',
  'Noah Anderson',
  'Olivia Taylor',
];

const USER_IDS = USER_NAMES.map(
  (_, i) => `550e8400-e29b-41d4-a716-44665544${String(i).padStart(4, '0')}`,
);

function makeUserRows(): TableRow[] {
  return USER_NAMES.map((name, i) => ({
    id: USER_IDS[i],
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    full_name: name,
    avatar_url: null,
    created_at: new Date(2025, 0, i + 1).toISOString(),
    updated_at: new Date(2025, 5, i + 1).toISOString(),
  }));
}

function makePostRows(): TableRow[] {
  const titles = [
    'Getting Started with Supabase',
    'Building a REST API in 5 Minutes',
    'Row Level Security Best Practices',
    'Real-time Subscriptions Deep Dive',
    'Edge Functions Tutorial',
    'Migrating from Firebase to Supabase',
    'Auth Providers Comparison',
    'Database Indexing Strategies',
    'Storage Bucket Policies Explained',
    'Deploying to Production',
    'Postgres Full-Text Search',
    'Handling File Uploads',
    'Multi-tenant Architecture',
    'CI/CD with Supabase CLI',
    'Performance Tuning Guide',
  ];
  return titles.map((title, i) => ({
    id: i + 1,
    title,
    content: `This is the content for "${title}". It covers important concepts and practical examples...`,
    author_id: USER_IDS[i % USER_IDS.length],
    published: i % 3 !== 2,
    created_at: new Date(2025, Math.floor(i / 3), (i % 28) + 1).toISOString(),
  }));
}

function makeCommentRows(): TableRow[] {
  const bodies = [
    'Great article, very helpful!',
    'Thanks for sharing this.',
    'Could you elaborate on the auth section?',
    'I had the same issue, this fixed it.',
    'Nice write-up, bookmarked.',
    'How does this scale in production?',
    'The code examples are really clear.',
    'Would love a follow-up on this topic.',
    'This saved me hours of debugging.',
    'Excellent explanation of RLS policies.',
    'Any plans to cover edge functions next?',
    'I tried this approach and it works perfectly.',
    'Minor typo in the third example.',
    'Can you share the repo link?',
    'Thanks, exactly what I was looking for.',
  ];
  return bodies.map((body, i) => ({
    id: i + 1,
    post_id: (i % 15) + 1,
    user_id: USER_IDS[(i + 3) % USER_IDS.length],
    body,
    created_at: new Date(2025, Math.floor(i / 4), (i % 28) + 5).toISOString(),
  }));
}

function makeCategoryRows(): TableRow[] {
  const categories = [
    { name: 'Tutorials', slug: 'tutorials', description: 'Step-by-step guides and walkthroughs' },
    { name: 'Announcements', slug: 'announcements', description: 'Product updates and releases' },
    { name: 'Engineering', slug: 'engineering', description: 'Technical deep dives' },
    { name: 'Community', slug: 'community', description: 'Community stories and highlights' },
    { name: 'Case Studies', slug: 'case-studies', description: 'Real-world usage examples' },
    { name: 'Tips & Tricks', slug: 'tips-tricks', description: 'Quick productivity tips' },
    { name: 'Security', slug: 'security', description: 'Security best practices' },
    { name: 'Performance', slug: 'performance', description: 'Optimization and benchmarking' },
    { name: 'Integrations', slug: 'integrations', description: 'Third-party integrations' },
    {
      name: 'Open Source',
      slug: 'open-source',
      description: 'Open source contributions and tools',
    },
    { name: 'DevOps', slug: 'devops', description: 'Deployment and infrastructure' },
    { name: 'Database', slug: 'database', description: 'PostgreSQL tips and patterns' },
  ];
  return categories.map((c, i) => ({
    id: i + 1,
    name: c.name,
    slug: c.slug,
    description: c.description,
  }));
}

function makeProfileRows(): TableRow[] {
  const usernames = [
    'alicej',
    'bobsmith',
    'charliecode',
    'dianap',
    'evelynn',
    'frankdev',
    'graceful',
    'hankw',
    'ivytech',
    'jackb',
    'karendx',
    'leogarcia',
    'miamdev',
    'noaha',
    'oliviat',
  ];
  const websites = [
    'https://alice.dev',
    null,
    'https://charlie.io',
    'https://diana.codes',
    null,
    'https://frank.dev',
    null,
    'https://hank.io',
    'https://ivy.tech',
    null,
    'https://karen.dev',
    null,
    'https://mia.dev',
    'https://noah.codes',
    null,
  ];
  const bios = [
    'Full-stack developer & open source enthusiast',
    'Backend engineer at a startup',
    'Building things with TypeScript',
    'Data scientist turned developer',
    'Security researcher',
    'DevOps engineer & coffee lover',
    'Frontend developer & UI designer',
    'Systems architect',
    'AI/ML engineer',
    'Mobile developer',
    'Cloud infrastructure specialist',
    'Freelance web developer',
    'Tech lead & mentor',
    'Student learning to code',
    'Product engineer',
  ];
  return USER_NAMES.map((_, i) => ({
    id: USER_IDS[i],
    username: usernames[i],
    website: websites[i],
    bio: bios[i],
    updated_at: new Date(2025, 5, i + 1).toISOString(),
  }));
}

function makeTableRowsMap(): Record<string, TableRow[]> {
  return {
    users: makeUserRows(),
    posts: makePostRows(),
    comments: makeCommentRows(),
    categories: makeCategoryRows(),
    profiles: makeProfileRows(),
  };
}

function makeAuthUsers(): AuthUser[] {
  const data = [
    { name: 'alice.johnson', provider: 'email' },
    { name: 'bob.smith', provider: 'github' },
    { name: 'charlie.chen', provider: 'google' },
    { name: 'diana.patel', provider: 'email' },
    { name: 'eve.williams', provider: 'github' },
    { name: 'frank.miller', provider: 'email' },
    { name: 'grace.lee', provider: 'google' },
    { name: 'hank.wilson', provider: 'email' },
    { name: 'ivy.thompson', provider: 'github' },
    { name: 'jack.brown', provider: 'email' },
    { name: 'karen.davis', provider: 'google' },
    { name: 'leo.garcia', provider: 'email' },
    { name: 'mia.martinez', provider: 'github' },
    { name: 'noah.anderson', provider: 'email' },
    { name: 'olivia.taylor', provider: 'google' },
    { name: 'peter.white', provider: 'email' },
    { name: 'quinn.harris', provider: 'github' },
    { name: 'rachel.clark', provider: 'email' },
    { name: 'sam.lewis', provider: 'google' },
    { name: 'tina.walker', provider: 'email' },
  ];
  return data.map((d, i) => ({
    id: `auth-${String(i + 1).padStart(4, '0')}`,
    email: `${d.name}@example.com`,
    phone: i % 3 === 0 ? `+1555${String(1000 + i).padStart(4, '0')}` : '',
    provider: d.provider,
    createdAt: new Date(2025, 0, i + 1).toISOString(),
    lastSignIn: new Date(2026, 2, 7 - (i % 7)).toISOString(),
    status: i === 4 ? 'banned' : i === 19 ? 'invited' : 'active',
  }));
}

function makeBuckets(): StorageBucket[] {
  return [
    {
      id: 'bkt_1',
      name: 'avatars',
      isPublic: true,
      sizeBytes: 52428800,
      fileCount: 342,
      createdAt: '2025-03-08T10:30:00Z',
    },
    {
      id: 'bkt_2',
      name: 'uploads',
      isPublic: false,
      sizeBytes: 209715200,
      fileCount: 1205,
      createdAt: '2025-03-08T10:30:00Z',
    },
    {
      id: 'bkt_3',
      name: 'public-assets',
      isPublic: true,
      sizeBytes: 10485760,
      fileCount: 87,
      createdAt: '2025-06-15T14:00:00Z',
    },
  ];
}

function makeStorageFiles(): StorageFile[] {
  return [
    {
      name: 'profile-pic-001.jpg',
      size: 245760,
      type: 'image/jpeg',
      createdAt: '2025-04-12T09:15:00Z',
      lastModified: '2025-04-12T09:15:00Z',
    },
    {
      name: 'profile-pic-002.png',
      size: 389120,
      type: 'image/png',
      createdAt: '2025-04-13T14:30:00Z',
      lastModified: '2025-04-13T14:30:00Z',
    },
    {
      name: 'avatar-default.svg',
      size: 4096,
      type: 'image/svg+xml',
      createdAt: '2025-03-08T10:30:00Z',
      lastModified: '2025-03-08T10:30:00Z',
    },
    {
      name: 'team-photo.jpg',
      size: 1048576,
      type: 'image/jpeg',
      createdAt: '2025-05-20T16:45:00Z',
      lastModified: '2025-05-20T16:45:00Z',
    },
    {
      name: 'logo-dark.png',
      size: 20480,
      type: 'image/png',
      createdAt: '2025-03-10T11:00:00Z',
      lastModified: '2025-06-01T08:00:00Z',
    },
    {
      name: 'banner-hero.webp',
      size: 512000,
      type: 'image/webp',
      createdAt: '2025-07-01T13:20:00Z',
      lastModified: '2025-07-01T13:20:00Z',
    },
    {
      name: 'document.pdf',
      size: 2097152,
      type: 'application/pdf',
      createdAt: '2025-08-15T10:00:00Z',
      lastModified: '2025-08-15T10:00:00Z',
    },
    {
      name: 'data-export.csv',
      size: 143360,
      type: 'text/csv',
      createdAt: '2025-09-01T07:30:00Z',
      lastModified: '2025-09-01T07:30:00Z',
    },
  ];
}

@Injectable({ providedIn: 'root' })
export class MockDataService {
  readonly projects = signal(PROJECTS);
  readonly tables = signal(makeTables());
  readonly authUsers = signal(makeAuthUsers());
  readonly storageBuckets = signal(makeBuckets());
  readonly storageFiles = signal(makeStorageFiles());
  readonly userRows = signal(makeUserRows());
  private readonly tableRowsMap = makeTableRowsMap();
  readonly currentProjectRef = signal('abcdefghijklmnop');

  readonly currentProject = computed(
    () => this.projects().find((p) => p.ref === this.currentProjectRef()) ?? PROJECTS[0],
  );

  readonly organization = signal(ORG);

  getProject(ref: string): Project | undefined {
    return this.projects().find((p) => p.ref === ref);
  }

  getRowsForTable(tableName: string): TableRow[] {
    return this.tableRowsMap[tableName] ?? [];
  }

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  formatDateTime(iso: string): string {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
