import React from "react";

import {
  ListViewProps,
  SwipeableListProps,
} from "../../../widgets/list-view/types/types.ts";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import SkeletonList from "../../../widgets/skeleton/skeleton-list/ui/skeleton-list.tsx";
import DeskCard from "../desk-card/ui/desk-card.tsx";
import { Desk } from "../types/types.ts";

type DeskListProps = ListViewProps<Desk> & SwipeableListProps;

export const DeskList = ({
  data,
  onPress,
  emptyComponent,
  fetchMore,
  isLoadingMore = false,
  hasMore = false,
  isLoading,
}: DeskListProps) => {
  return (
    <ListView<Desk>
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <DeskCard name={item.name} onPress={() => onPress(item.id)} />
      )}
      emptyComponent={
        isLoading || data?.length === 0 ? (
          <SkeletonList />
        ) : data?.length ? (
          emptyComponent
        ) : null
      }
      fetchMore={fetchMore}
      isLoadingMore={isLoadingMore}
      hasMore={hasMore}
    />
  );
};
