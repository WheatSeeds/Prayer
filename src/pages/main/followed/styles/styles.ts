import { COLORS } from "@shared/assets/styles/colors.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
    backgroundColor: COLORS.GRAYSCALE_200,
  },
  flatListContent: {
    flexGrow: 1,
  },
  addButton: {
    position: "absolute",
    right: 16,
    bottom: 12,
  },
});
