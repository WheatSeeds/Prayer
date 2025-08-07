import { StyleSheet } from "react-native";

import { COLORS } from "../../../../../shared/assets/styles/colors.ts";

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
});
