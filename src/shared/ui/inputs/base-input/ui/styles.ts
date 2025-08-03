import { StyleSheet } from "react-native";

import { COLORS } from "../../../../assets/styles/colors.ts";

export const styles = StyleSheet.create({
  root: {
    width: 327,
    height: 98,
  },
  label: {
    color: COLORS.GRAYSCALE_700,
    height: 22,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    backgroundColor: "#fff",
    height: 46,
  },
  input: {
    flex: 1,
    color: COLORS.GRAYSCALE_800,
  },
  contentLeft: {
    marginRight: 8,
  },
  contentRight: {
    marginLeft: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  caption: {},
  captionError: {
    color: "#d00",
  },
  captionSuccess: {
    color: "#0a0",
  },
});
