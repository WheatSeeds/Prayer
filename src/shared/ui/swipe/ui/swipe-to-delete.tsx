import React from "react";
import { View } from "react-native";
import { Swipeable } from "react-native-gesture-handler";

import DeleteButton from "../../buttons/delete-button/ui/delete-button.tsx";

type SwipeToDeleteProps = {
  children: React.ReactNode;
  onDelete: () => void;
  buttonVariant: "initial" | "secondary";
};

export const SwipeToDelete = ({
  children,
  onDelete,
  buttonVariant,
}: SwipeToDeleteProps) => {
  const renderRightActions = () => (
    <View
      style={{
        width: 52,
        height: "100%",
        justifyContent: "center",
        overflow: "visible",
      }}
    >
      <DeleteButton variant={buttonVariant} onPress={onDelete} />
    </View>
  );

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
      {children}
    </Swipeable>
  );
};
