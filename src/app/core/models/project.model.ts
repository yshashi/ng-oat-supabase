export interface Organization {
  id: string;
  name: string;
  slug: string;
}

export interface Project {
  id: string;
  name: string;
  ref: string;
  organization: Organization;
  region: string;
  regionFlag: string;
  status: 'active' | 'paused' | 'coming_up';
  plan: 'free' | 'pro' | 'team' | 'enterprise';
  databaseHost: string;
  anonKey: string;
  serviceRoleKey: string;
  jwtSecret: string;
  apiUrl: string;
  createdAt: string;
}
