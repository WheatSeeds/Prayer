import { COLORS } from "@shared/assets/styles/colors.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  initial: {
    width: 76,
    height: 76,
  },
  secondary: {
    width: 76,
    height: 95,
  },
  base: {
    backgroundColor: COLORS.ADDITIONAL_ERROR,
    justifyContent: "center",
    position: "absolute",
    right: 0,
    width: 76,
    height: "100%",
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
  },
  icon: {
    position: "absolute",
    right: 16,
  },
});
