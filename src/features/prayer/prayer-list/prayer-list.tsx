import React, { ComponentType } from "react";

import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import PrayerCard from "../../../widgets/prayer-card/ui/prayer-card.tsx";
import { Prayer } from "../types/types.ts";

type PrayerListProps = {
  data: Prayer[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
};

export const PrayerList = ({
  data,
  onPress,
  emptyComponent,
}: PrayerListProps) => {
  return (
    <ListView<Prayer>
      data={data}
      renderItem={({ item }) => (
        <PrayerCard
          title={item.title}
          completesCount={item.completesCount}
          subscribersCount={item.subscribersCount}
          onPress={() => onPress(item.id)}
        />
      )}
      emptyComponent={emptyComponent}
    />
  );
};
