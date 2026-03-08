export interface AuthUser {
  id: string;
  email: string;
  phone: string;
  provider: string;
  createdAt: string;
  lastSignIn: string;
  status: 'active' | 'banned' | 'invited';
}

export interface StorageBucket {
  id: string;
  name: string;
  isPublic: boolean;
  sizeBytes: number;
  fileCount: number;
  createdAt: string;
}

export interface StorageFile {
  name: string;
  size: number;
  type: string;
  createdAt: string;
  lastModified: string;
}
