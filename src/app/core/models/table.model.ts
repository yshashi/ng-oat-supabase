export interface DbColumn {
  name: string;
  type: string;
  isPrimary: boolean;
  isNullable: boolean;
  defaultValue: string | null;
}

export interface DatabaseTable {
  id: number;
  schema: string;
  name: string;
  rowCount: number;
  sizeBytes: number;
  columns: DbColumn[];
}

export type TableRow = Record<string, unknown>;
