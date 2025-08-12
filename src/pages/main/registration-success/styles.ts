import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    justifyContent: "center",
    alignItems: "center",
    gap: 215,
    marginTop: 192,
  },
  content: {
    gap: 20,
    alignItems: "center",
  },
  message: {
    ...TYPOGRAPHY.Headline1_SemiBold_20pt,
    color: COLORS.GRAYSCALE_800,
  },
});
