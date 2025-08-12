import React from "react";

import { SwipeToDelete } from "../../../shared/ui/swipe/ui/swipe-to-delete.tsx";
import {
  ListViewProps,
  SwipeableListProps,
} from "../../../widgets/list-view/types/types.ts";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import SkeletonList from "../../../widgets/skeleton/skeleton-list/ui/skeleton-list.tsx";
import PrayerCard from "../prayer-card/ui/prayer-card.tsx";
import { Prayer } from "../types/types.ts";

type PrayerListProps = ListViewProps<Prayer> & SwipeableListProps;

export const PrayerList = ({
  data,
  onPress,
  emptyComponent,
  isSwipeable,
  onSwipe,
  isLoading,
}: PrayerListProps) => {
  return (
    <ListView<Prayer>
      data={data}
      renderItem={({ item }) => {
        return isSwipeable && onSwipe ? (
          <SwipeToDelete
            onDelete={() => onSwipe(item.id)}
            buttonVariant="secondary"
          >
            <PrayerCard prayerId={item.id} onPress={() => onPress(item.id)} />
          </SwipeToDelete>
        ) : (
          <PrayerCard prayerId={item.id} onPress={() => onPress(item.id)} />
        );
      }}
      emptyComponent={
        isLoading || data?.length === 0 ? (
          <SkeletonList />
        ) : data?.length ? (
          emptyComponent
        ) : null
      }
    />
  );
};
