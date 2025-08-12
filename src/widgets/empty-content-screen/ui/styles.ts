import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    position: "relative",
    paddingTop: 124,
    height: "100%",
  },
  emptyContent: {
    alignItems: "center",
    gap: 20,
  },
  emptyText: {
    ...TYPOGRAPHY.Headline3_Regular_18pt,
    color: COLORS.GRAYSCALE_800,
  },
  arrow: {
    position: "absolute",
    right: 106,
    bottom: 90,
  },
});
