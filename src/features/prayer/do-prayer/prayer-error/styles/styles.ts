import { COLORS } from "@shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "@shared/assets/styles/typography.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  text: {
    textAlign: "center",
    width: 250,
  },
  root: {
    width: 343,
    height: 259,
    backgroundColor: COLORS.GRAYSCALE_100,
    gap: 28,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28,
  },
  title: {
    ...TYPOGRAPHY.Title2_SemiBold_28pt,
  },
  message: {
    ...TYPOGRAPHY.Headline3_Regular_18pt,
  },
});
