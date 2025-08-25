import React, { useCallback } from "react";
import { FlatList, View } from "react-native";

import { ListViewProps } from "../types/types";
import { styles } from "./styles/styles";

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
        styles.contentContainer,
        !isEmpty && styles.contentContainerNonEmpty,
        style,
      ]}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.3}
      ListFooterComponent={
        isLoadingMore ? <View style={styles.footer} /> : null
      }
    />
  );
}
