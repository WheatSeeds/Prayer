import { StyleSheet } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";

export const styles = StyleSheet.create({
  root: {
    padding: 16,
    backgroundColor: COLORS.GRAYSCALE_100,
    width: 343,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  date: {
    ...TYPOGRAPHY.Body4_Regular_14pt,
    color: COLORS.GRAYSCALE_700,
  },
  user: {
    ...TYPOGRAPHY.Body1_Medium_16pt,
    color: COLORS.GRAYSCALE_800,
  },
  body: {
    ...TYPOGRAPHY.Body2_Regular_16pt,
    color: COLORS.GRAYSCALE_800,
  },
});
