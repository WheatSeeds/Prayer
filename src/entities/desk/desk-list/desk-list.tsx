import {
  ListViewProps,
  SwipeableListProps,
} from "@widgets/list-view/types/types";
import { ListView } from "@widgets/list-view/ui/list-view";
import SkeletonList from "@widgets/skeleton/skeleton-list/ui/skeleton-list";
import React from "react";

import DeskCard from "../desk-card/ui/desk-card";
import { Desk } from "../types/types";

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
        <DeskCard
          name={item.name}
          onPress={() => onPress(item.id, `${item.name}'s desk`)}
        />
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
