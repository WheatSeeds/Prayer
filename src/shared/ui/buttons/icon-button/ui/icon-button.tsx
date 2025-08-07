import React from "react";
import { Pressable, View } from "react-native";

import { IconButtonProps } from "../types/types.ts";
import { getIconButtonStyles } from "./styles/get-icon-button-styles.ts";

export const IconButton = ({
  variant,
  form,
  icon,
  isLoading = false,
  isDisable = false,
  onPress,
  style,
  ...props
}: IconButtonProps) => {
  return (
    <Pressable
      style={({ pressed }) => [
        getIconButtonStyles(variant, form, pressed, isLoading, isDisable),
        style,
      ]}
      disabled={isDisable}
      onPress={onPress}
      {...props}
    >
      <View>{!isLoading ? icon : null}</View>
    </Pressable>
  );
};
