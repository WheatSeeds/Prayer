import { StyleSheet } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";

export const styles = StyleSheet.create({
  content: {
    gap: 2,
    marginRight: 20,
  },
  counters: {
    flexDirection: "row",
    gap: 12,
  },
  indicator: {
    width: 24,
    height: 47,
    backgroundColor: COLORS.CARD_INDICATOR_BLUE,
    borderRadius: 10,
    marginRight: 12,
    marginLeft: 24,
  },
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    width: 343,
    height: 95,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderRadius: 24,
  },
});
