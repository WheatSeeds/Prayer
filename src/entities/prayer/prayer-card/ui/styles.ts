import { StyleSheet } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    width: 343,
    height: 95,
    backgroundColor: COLORS.GRAYSCALE_100,
    borderRadius: 24,
  },
  indicator: {
    width: 24,
    height: 47,
    backgroundColor: COLORS.CARD_INDICATOR_BLUE,
    borderRadius: 10,
    marginRight: 12,
    marginLeft: 24,
  },
  content: {
    gap: 2,
    marginRight: 20,
  },
  counters: {
    flexDirection: "row",
    gap: 12,
  },
  title: {
    color: COLORS.GRAYSCALE_800,
    ...TYPOGRAPHY.Headline2_Medium_18pt,
  },
  counterLabel: {
    color: COLORS.GRAYSCALE_700,
    ...TYPOGRAPHY.Body4_Regular_14pt,
  },
  counterValue: {
    color: COLORS.GRAYSCALE_800,
    ...TYPOGRAPHY.Body3_Bold_14pt,
  },
});
