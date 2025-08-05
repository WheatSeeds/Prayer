import React, { ComponentType } from "react";
import { FlatList, FlatListProps, View, ViewStyle } from "react-native";

type ListViewProps<T> = {
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
  itemSpacing?: number;
  style?: ViewStyle;
} & Omit<FlatListProps<T>, "ItemSeparatorComponent" | "ListEmptyComponent">;

export function ListView<T>({
  data,
  renderItem,
  keyExtractor = (item: any) => item.id.toString(),
  emptyComponent,
  style,
  itemSpacing = 24,
}: ListViewProps<T>) {
  return (
    <View>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={emptyComponent}
        ItemSeparatorComponent={() => <View style={{ height: itemSpacing }} />}
        contentContainerStyle={[{ flexGrow: 1, height: "100%" }, style]}
      />
    </View>
  );
}
