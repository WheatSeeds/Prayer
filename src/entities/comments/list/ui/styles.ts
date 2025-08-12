import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: COLORS.GRAYSCALE_500,
  },
  label: {
    ...TYPOGRAPHY.Headline2_Medium_18pt,
  },
});
