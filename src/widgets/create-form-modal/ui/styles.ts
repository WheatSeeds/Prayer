import { StyleSheet } from "react-native";

import { COLORS } from "../../../shared/assets/styles/colors.ts";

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
    alignItems: "center",
    width: 295,
  },
});
