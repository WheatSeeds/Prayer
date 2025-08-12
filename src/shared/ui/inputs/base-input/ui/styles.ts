import { StyleSheet } from "react-native";

import { COLORS } from "../../../../assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../assets/styles/typography.ts";

export const styles = StyleSheet.create({
  root: {
    width: 343,
  },
  label: {
    color: COLORS.GRAYSCALE_700,
    height: 22,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  border: {
    borderBottomWidth: 1,
    height: 46,
    width: 343,
  },
  clear: {
    borderBottomWidth: 0,
    height: 56,
    borderRadius: 16,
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
  caption: {
    marginTop: 6,
    ...TYPOGRAPHY.Body4_Regular_14pt,
  },
  captionError: {
    color: "#d00",
  },
  captionSuccess: {
    color: "#0a0",
  },
});
