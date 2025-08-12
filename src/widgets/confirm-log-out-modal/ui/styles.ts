import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    gap: 8,
    position: "absolute",
    bottom: 46,
  },
  container: {
    height: 108,
    width: 327,
    backgroundColor: COLORS.GRAYSCALE_800,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
  },
  text: {
    color: COLORS.GRAYSCALE_700,
    ...TYPOGRAPHY.Body4_Regular_14pt,
    justifyContent: "center",
  },
  message: {
    height: 54,
    width: "100%",
    borderBottomWidth: 1,
    borderColor: COLORS.GRAYSCALE_700,
    alignItems: "center",
    justifyContent: "center",
  },
});
