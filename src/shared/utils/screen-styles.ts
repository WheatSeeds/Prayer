import { COLORS } from "@shared/assets/styles/colors.ts";
import { StyleSheet } from "react-native";

export const screenStyles = StyleSheet.create({
  root: {
    backgroundColor: COLORS.GRAYSCALE_200,
    flex: 1,
    position: "relative",
    justifyContent: "center",
  },
});
