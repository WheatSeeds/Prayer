import { StyleSheet } from "react-native";

import { COLORS } from "../../../shared/assets/styles/colors.ts";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-end",
    paddingBottom: 20,
  },
  root: {
    width: "100%",
    padding: 24,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 74,
  },
  title: {
    alignSelf: "flex-start",
    marginBottom: 24,
  },
  buttons: {
    marginTop: 14,
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
});
