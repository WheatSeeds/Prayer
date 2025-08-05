import React, { ComponentType } from "react";

import DeskCard from "../../../widgets/desk-card/ui/desk-card.tsx";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import { Desk } from "../types/types.ts";

type ColumnListProps = {
  data: Desk[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
};

export const DeskList = ({
  data,
  onPress,
  emptyComponent,
}: ColumnListProps) => {
  return (
    <ListView<Desk>
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <DeskCard name={item.name} onPress={() => onPress(item.id)} />
      )}
      emptyComponent={emptyComponent}
    />
  );
};
