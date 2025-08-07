import React, { ComponentType } from "react";

import { SwipeToDelete } from "../../../shared/ui/swipe/ui/swipe-to-delete.tsx";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import PrayerCard from "../prayer-card/ui/prayer-card.tsx";
import { Prayer } from "../types/types.ts";

type PrayerListProps = {
  data: Prayer[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
  isSwipeable?: boolean;
  onSwipe: (id: number) => void;
};

export const PrayerList = ({
  data,
  onPress,
  emptyComponent,
  isSwipeable,
  onSwipe,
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
      emptyComponent={emptyComponent}
    />
  );
};
