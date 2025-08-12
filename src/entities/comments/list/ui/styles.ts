import { StyleSheet } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";

export const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: COLORS.GRAYSCALE_500,
  },
  label: {
    ...TYPOGRAPHY.Headline2_Medium_18pt,
  },
});
