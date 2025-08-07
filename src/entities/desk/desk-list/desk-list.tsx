import React, { ComponentType } from "react";

import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import DeskCard from "../desk-card/ui/desk-card.tsx";
import { Desk } from "../types/types.ts";

type ColumnListProps = {
  data: Desk[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
  isLoading: boolean;
};

export const DeskList = ({
  data,
  onPress,
  emptyComponent,
  isLoading,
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
