import { StyleSheet } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.GRAYSCALE_200,
    alignItems: "center",
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    ...TYPOGRAPHY.Headline2_Medium_18pt,
    marginBottom: 8,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 24,
    color: COLORS.GRAYSCALE_500,
  },
});
