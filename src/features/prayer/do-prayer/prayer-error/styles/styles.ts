import { COLORS } from "@shared/assets/styles/colors.ts";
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
});
