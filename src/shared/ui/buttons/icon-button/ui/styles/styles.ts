import { StyleSheet } from "react-native";

import { COLORS } from "../../../../../assets/styles/colors.ts";

export const iconButtonStyles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
  },
});

export const iconButtonBackgroundColor = {
  primary_initial: COLORS.GRAYSCALE_800,
  primary_loading: COLORS.GRAYSCALE_800,
  primary_pressed: COLORS.GRAYSCALE_700,
  primary_disabled: COLORS.GRAYSCALE_500,

  secondary_initial: COLORS.GRAYSCALE_200,
  secondary_loading: COLORS.GRAYSCALE_200,
  secondary_pressed: COLORS.GRAYSCALE_500,
  secondary_disabled: COLORS.GRAYSCALE_300,
};

export const iconButtonForm = StyleSheet.create({
  circle: {
    width: 65,
    height: 65,
    borderRadius: 95,
  },
  square: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  initial: {
    width: 46,
    height: 46,
    borderRadius: 12,
  },
});
