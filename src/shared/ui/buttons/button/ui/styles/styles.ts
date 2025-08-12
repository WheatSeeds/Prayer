import { StyleSheet, ViewStyle } from "react-native";

import { COLORS } from "../../../../../assets/styles/colors.ts";
import { ButtonSize, ButtonVariantKey } from "../../types/types.ts";

export const buttonSize: Record<Lowercase<ButtonSize>, ViewStyle> = {
  large: { width: 327, height: 54 },
  medium: { width: 295, height: 54 },
  small: { width: 147, height: 46 },
};

export const buttonStyles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 18,
  },
  content: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
    justifyContent: "center",
  },
});

export const buttonTextColors: Record<ButtonVariantKey, string> = {
  primary_initial: COLORS.GRAYSCALE_100,
  primary_loading: COLORS.GRAYSCALE_100,
  primary_pressed: COLORS.GRAYSCALE_100,
  primary_disabled: COLORS.GRAYSCALE_100,
  primary_exit: COLORS.ADDITIONAL_ERROR,

  secondary_initial: COLORS.GRAYSCALE_800,
  secondary_loading: COLORS.GRAYSCALE_800,
  secondary_pressed: COLORS.GRAYSCALE_800,
  secondary_disabled: COLORS.GRAYSCALE_600,
  secondary_exit: COLORS.GRAYSCALE_600,

  subscribe_initial: COLORS.GRAYSCALE_100,
  subscribe_loading: COLORS.GRAYSCALE_100,
  subscribe_pressed: COLORS.GRAYSCALE_100,
  subscribe_disabled: COLORS.GRAYSCALE_400,
  subscribe_exit: COLORS.GRAYSCALE_600,
};

export const buttonBackgroundColors: Record<ButtonVariantKey, string> = {
  primary_initial: COLORS.GRAYSCALE_800,
  primary_loading: COLORS.GRAYSCALE_800,
  primary_pressed: COLORS.GRAYSCALE_700,
  primary_disabled: COLORS.GRAYSCALE_500,
  primary_exit: COLORS.GRAYSCALE_800,

  secondary_initial: COLORS.GRAYSCALE_300,
  secondary_loading: COLORS.GRAYSCALE_300,
  secondary_pressed: COLORS.GRAYSCALE_600,
  secondary_disabled: COLORS.GRAYSCALE_300,
  secondary_exit: COLORS.GRAYSCALE_300,

  subscribe_initial: COLORS.GRAYSCALE_300,
  subscribe_loading: COLORS.GRAYSCALE_300,
  subscribe_pressed: COLORS.GRAYSCALE_300,
  subscribe_disabled: COLORS.GRAYSCALE_300,
  subscribe_exit: COLORS.GRAYSCALE_300,
};
