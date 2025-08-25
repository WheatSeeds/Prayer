import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    width: 343,
    height: 259,
    backgroundColor: COLORS.GRAYSCALE_100,
    gap: 28,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28,
  },
  content: {
    gap: 20,
    justifyContent: "center",
    alignItems: "flex-start",
    width: 295,
    overflow: "hidden",
  },
  text: {
    ...TYPOGRAPHY.Title2_SemiBold_28pt,
    marginBottom: 8,
  },
});
