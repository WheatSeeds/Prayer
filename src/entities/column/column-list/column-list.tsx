import React, { ComponentType } from "react";

import { SwipeToDelete } from "../../../shared/ui/swipe/ui/swipe-to-delete.tsx";
import { ListView } from "../../../widgets/list-view/ui/list-view.tsx";
import DeskCard from "../../desk/desk-card/ui/desk-card.tsx";
import { Column } from "../types/types.ts";

type ColumnListProps = {
  data: Column[];
  onPress: (id: number) => void;
  emptyComponent?: React.ReactElement | ComponentType<any> | null;
  isSwipeable: boolean;
  onSwipe: (id: number) => void;
  isLoading?: boolean;
};

export const ColumnList = ({
  data,
  onPress,
  emptyComponent,
  isSwipeable,
  onSwipe,
  isLoading,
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
            <DeskCard name={item.title} onPress={() => onPress(item.id)} />
          </SwipeToDelete>
        ) : (
          <DeskCard name={item.title} onPress={() => onPress(item.id)} />
        );
      }}
      emptyComponent={emptyComponent}
    />
  );
};
