import { COLORS } from "@shared/assets/styles/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: 311,
    height: 76,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderRadius: 24,
  },
  content: {
    color: COLORS.GRAYSCALE_800,
    marginLeft: 24,
  },
});
