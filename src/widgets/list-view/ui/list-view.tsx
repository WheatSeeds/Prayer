import React, { useCallback } from "react";
import { FlatList, View } from "react-native";

import { ListViewProps } from "../types/types.ts";

export function ListView<T>({
  data,
  renderItem,
  keyExtractor = (item: any) => item.id?.toString(),
  emptyComponent,
  style,
  itemSpacing = 24,
  fetchMore,
  isLoadingMore = false,
  hasMore = false,
}: ListViewProps<T>) {
  const isEmpty = !data || data.length === 0;

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMore && fetchMore) {
      fetchMore();
    }
  }, [isLoadingMore, hasMore, fetchMore]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListEmptyComponent={emptyComponent}
      ItemSeparatorComponent={() => <View style={{ height: itemSpacing }} />}
      contentContainerStyle={[
        {
          flexGrow: 1,
          alignItems: !isEmpty ? "center" : undefined,
          paddingVertical: !isEmpty ? 24 : 0,
        },
        style,
      ]}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.3}
      ListFooterComponent={
        isLoadingMore ? <View style={{ paddingVertical: 16 }} /> : null
      }
    />
  );
}
