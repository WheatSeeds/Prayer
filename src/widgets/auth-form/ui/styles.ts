import { StyleSheet } from "react-native";

import { COLORS } from "../../../shared/assets/styles/colors.ts";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    backgroundColor: COLORS.GRAYSCALE_100,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    gap: 24,
    position: "absolute",
    bottom: 76,
    padding: 24,
  },
  title: {
    alignSelf: "flex-start",
    marginTop: 24,
  },
  buttons: {
    marginTop: 14,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  textBottom: {
    color: COLORS.GRAYSCALE_800,
  },
});
