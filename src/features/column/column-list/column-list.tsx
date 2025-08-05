import React, { ComponentType } from "react";

import DeskCard from "../../../widgets/desk-card/ui/desk-card.tsx";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import { Column } from "../types/types.ts";

type ColumnListProps = {
  data: Column[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
};

export const ColumnList = ({
  data,
  onPress,
  emptyComponent,
}: ColumnListProps) => {
  return (
    <ListView<Column>
      data={data}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <DeskCard name={item.title} onPress={() => onPress(item.id)} />
      )}
      emptyComponent={emptyComponent}
    />
  );
};
