import { useCallback, useEffect, useState } from "react";

import {
  PaginatedResponse,
  PaginationParams,
  UseScrollResult,
} from "./types.ts";

export function useScroll<TItem, TParams extends Record<string, any>>(
  useQueryHook: (
    args: TParams & PaginationParams,
    options?: any,
  ) => {
    data?: PaginatedResponse<TItem>;
    isFetching: boolean;
    isLoading: boolean;
    refetch: () => void;
  },
  baseParams: TParams,
  limit: number,
): UseScrollResult<TItem> {
  const [items, setItems] = useState<TItem[]>([]);
  const [afterCursor, setAfterCursor] = useState<string | undefined>(undefined);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const { data, isFetching, isLoading, refetch } = useQueryHook({
    ...(baseParams as TParams),
    limit,
    afterCursor,
  });

  useEffect(() => {
    if (!data) return;

    if (!afterCursor) {
      setItems(data.data);
    } else if (data.data.length) {
      setItems((prev) => {
        const ids = new Set(prev.map((item: any) => item.id));
        const newItems = data.data.filter((item: any) => !ids.has(item.id));
        return [...prev, ...newItems];
      });
    }
    setIsLoadingMore(false);
  }, [afterCursor, data]);

  const hasMore = Boolean(data?.cursor?.afterCursor);

  const fetchMore = useCallback(() => {
    if (!hasMore || isFetching) return;
    setIsLoadingMore(true);
    setAfterCursor(data?.cursor?.afterCursor);
  }, [hasMore, isFetching, data?.cursor?.afterCursor]);

  const handleRefetch = useCallback(() => {
    setAfterCursor(undefined);
    refetch();
  }, [refetch]);

  return {
    data: items,
    isLoading,
    isLoadingMore,
    hasMore,
    fetchMore,
    refetch: handleRefetch,
  };
}
