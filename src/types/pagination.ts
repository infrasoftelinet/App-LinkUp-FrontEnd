export type Pagination = {
  pageNumber: number;
  pageSize: number;
  total: number;
  succeeded: boolean;
  error: string|null;
};

export type SortType = 'asc' | 'desc';