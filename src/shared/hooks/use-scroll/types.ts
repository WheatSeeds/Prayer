type Cursor = {
  afterCursor?: string;
  beforeCursor?: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  cursor?: Cursor;
};

export type PaginationParams = {
  limit: number;
  afterCursor?: string;
};

export interface UseScrollResult<T> {
  data: T[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  fetchMore: () => void;
  refetch: () => void;
}
