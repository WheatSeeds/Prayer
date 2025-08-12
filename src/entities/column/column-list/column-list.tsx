import React from "react";

import { SwipeToDelete } from "../../../shared/ui/swipe/ui/swipe-to-delete.tsx";
import {
  ListViewProps,
  SwipeableListProps,
} from "../../../widgets/list-view/types/types.ts";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import SkeletonList from "../../../widgets/skeleton/skeleton-list/ui/skeleton-list.tsx";
import DeskCard from "../../desk/desk-card/ui/desk-card.tsx";
import { Column } from "../types/types.ts";

type ColumnListProps = ListViewProps<Column> & SwipeableListProps;

export const ColumnList = ({
  data,
  onPress,
  emptyComponent,
  isSwipeable,
  onSwipe,
  isLoading,
  fetchMore,
  isLoadingMore = false,
  hasMore = false,
}: ColumnListProps) => {
  return (
    <ListView<Column>
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => {
        return isSwipeable && onSwipe ? (
          <SwipeToDelete
            onDelete={() => onSwipe(item.id)}
            buttonVariant="secondary"
          >
            <DeskCard name={item.title} onPress={() => onPress(item.id)} />
          </SwipeToDelete>
        ) : (
          <DeskCard name={item.title} onPress={() => onPress(item.id)} />
        );
      }}
      emptyComponent={
        isLoading ? (
          <SkeletonList />
        ) : data?.length === 0 ? (
          emptyComponent
        ) : null
      }
      fetchMore={fetchMore}
      isLoadingMore={isLoadingMore}
      hasMore={hasMore}
    />
  );
};
