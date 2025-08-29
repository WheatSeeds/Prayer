import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  gridContainer: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    marginVertical: 12,
  },
  block: {
    width: 150,
    height: 109,
    backgroundColor: COLORS.GRAYSCALE_100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 28,
  },
  title: {
    ...TYPOGRAPHY.Headline3_Regular_18pt,
  },
  text: {
    ...TYPOGRAPHY.Headline1_SemiBold_20pt,
  },
});
