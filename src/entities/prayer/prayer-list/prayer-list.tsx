import { SwipeToDelete } from "@shared/ui/swipe/ui/swipe-to-delete";
import {
  ListViewProps,
  SwipeableListProps,
} from "@widgets/list-view/types/types";
import { ListView } from "@widgets/list-view/ui/list-view";
import SkeletonList from "@widgets/skeleton/skeleton-list/ui/skeleton-list";
import React from "react";

import PrayerCard from "../prayer-card/ui/prayer-card";
import { Prayer } from "../types/types";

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
            <PrayerCard
              prayerId={item.id}
              onPress={() => onPress(item.id, item.title)}
            />
          </SwipeToDelete>
        ) : (
          <PrayerCard
            prayerId={item.id}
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
    />
  );
};
