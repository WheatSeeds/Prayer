import React from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";

import { TYPOGRAPHY } from "../../../../assets/styles/typography.ts";
import { ButtonProps } from "../types/types.ts";
import { getButtonStyles } from "./styles/get-button-styles.ts";

export const Button = ({
  size,
  variant,
  text,
  children,
  isLoading = false,
  isDisable = false,
  onPress,
}: ButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisable || isLoading}
      style={({ pressed }) =>
        getButtonStyles(variant, size, pressed, isLoading, isDisable).container
      }
    >
      {isLoading ? (
        <ActivityIndicator
          color={
            getButtonStyles(variant, size, false, isLoading, isDisable)
              .textColor
          }
        />
      ) : (
        <Text
          style={[
            {
              color: getButtonStyles(variant, size, false, isLoading, isDisable)
                .textColor,
            },
            TYPOGRAPHY.Body1_Medium_16pt,
          ]}
        >
          {text}
        </Text>
      )}
      {!isLoading && children}
    </Pressable>
  );
};
