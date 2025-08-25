import { COLORS } from "@shared/assets/styles/colors";
import { TYPOGRAPHY } from "@shared/assets/styles/typography";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    width: 343,
  },
  label: {
    color: COLORS.GRAYSCALE_700,
    height: 22,
    ...TYPOGRAPHY.Headline4_SemiBold_16pt,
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
    ...TYPOGRAPHY.Body2_Regular_16pt,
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
