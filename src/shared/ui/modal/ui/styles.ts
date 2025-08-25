import { COLORS } from "@shared/assets/styles/colors.ts";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalInner: {
    width: "100%",
  },
  modalBase: {
    width: 343,
    height: 259,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderRadius: 28,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 20,
  },
});
