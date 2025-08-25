import React, { ComponentType } from "react";
import { FlatListProps, ViewStyle } from "react-native";

export type ListViewProps<T> = {
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
  itemSpacing?: number;
  style?: ViewStyle;
  fetchMore?: () => void | Promise<void>;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  renderItem?: FlatListProps<T>["renderItem"];
} & Omit<
  Partial<FlatListProps<T>>,
  "ItemSeparatorComponent" | "ListEmptyComponent"
>;

export type SwipeableListProps = {
  onPress: (id: number, name?: string) => void;
  isSwipeable: boolean;
  onSwipe?: (id: number) => void;
  isLoading?: boolean;
};
