import SvgLoadingMediumDark from "@shared/assets/icons/components/loading-medium-dark";
import SvgLoadingMediumWhite from "@shared/assets/icons/components/loading-medium-white";
import RotatingLoader from "@widgets/loader/roating-loader";
import React from "react";
import { Pressable, Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../../assets/styles/typography";
import { ButtonProps } from "../types/types";
import { getButtonStyles } from "./styles/get-button-styles";
import { buttonStyles } from "./styles/styles";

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
        <RotatingLoader>
          {variant === "primary" ? (
            <SvgLoadingMediumWhite />
          ) : (
            <SvgLoadingMediumDark />
          )}
        </RotatingLoader>
      ) : (
        <View style={buttonStyles.content}>
          {text && (
            <Text
              style={[
                {
                  color: getButtonStyles(
                    variant,
                    size,
                    false,
                    isLoading,
                    isDisable,
                  ).textColor,
                },
                TYPOGRAPHY.Body1_Medium_16pt,
              ]}
            >
              {text}
            </Text>
          )}
          {children}
        </View>
      )}
    </Pressable>
  );
};
