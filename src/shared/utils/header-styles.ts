import { COLORS } from "../assets/styles/colors.ts";
import { TYPOGRAPHY } from "../assets/styles/typography.ts";

export const mainHeaderStyles = {
  headerTitleStyle: {
    color: COLORS.GRAYSCALE_800,
    ...TYPOGRAPHY.Headline1_SemiBold_20pt,
  },
  headerStyle: {
    width: "100%" as const,
    paddingBottom: 24,
    paddingTop: 12,
    elevation: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
  },
};
