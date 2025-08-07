import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";

export const styles = StyleSheet.create({
  root: {
    alignItems: "center",
  },
  label: {
    ...TYPOGRAPHY.Headline2_Medium_18pt,
  },
});
