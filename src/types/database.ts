export type QueryResult<T> = {
  rows: T[];
  rowCount: number;
};

export type DatabaseClient = {
  query: (text: string, params?: any[]) => Promise<QueryResult<any>>;
  release: () => void;
};