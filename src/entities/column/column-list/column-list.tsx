import { SwipeToDelete } from "@shared/ui/swipe/ui/swipe-to-delete";
import {
  ListViewProps,
  SwipeableListProps,
} from "@widgets/list-view/types/types";
import { ListView } from "@widgets/list-view/ui/list-view";
import SkeletonList from "@widgets/skeleton/skeleton-list/ui/skeleton-list";
import React from "react";

import DeskCard from "../../desk/desk-card/ui/desk-card";
import { Column } from "../types/types";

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
            <DeskCard
              name={item.title}
              onPress={() => onPress(item.id, item.title)}
            />
          </SwipeToDelete>
        ) : (
          <DeskCard
            name={item.title}
            onPress={() => onPress(item.id, item.title)}
          />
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
