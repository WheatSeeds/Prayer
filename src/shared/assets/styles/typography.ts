import { TextStyle } from "react-native";

export const TYPOGRAPHY: { [key: string]: TextStyle } = {
  Title1_Bold_28pt: {
    fontFamily: "Outfit Bold",
    fontWeight: "700",
    fontSize: 28,
    lineHeight: (140 * 28) / 100,
    letterSpacing: 0,
  },
  Title2_SemiBold_28pt: {
    fontFamily: "Outfit SemiBold",
    fontWeight: "600",
    fontSize: 28,
    lineHeight: (140 * 28) / 100,
    letterSpacing: 0,
  },

  Headline1_SemiBold_20pt: {
    fontFamily: "Outfit SemiBold",
    fontWeight: "600",
    fontSize: 20,
    lineHeight: (140 * 20) / 100,
    letterSpacing: 0,
  },
  Headline2_Medium_18pt: {
    fontFamily: "Outfit Medium",
    fontWeight: "500",
    fontSize: 18,
    lineHeight: (140 * 18) / 100,
    letterSpacing: 0,
  },
  Headline3_Regular_18pt: {
    fontFamily: "Outfit Regular",
    fontWeight: "400",
    fontSize: 18,
    lineHeight: (140 * 18) / 100,
    letterSpacing: 0,
  },
  Headline4_SemiBold_16pt: {
    fontFamily: "Outfit SemiBold",
    fontWeight: "600",
    fontSize: 16,
    lineHeight: (140 * 16) / 100,
    letterSpacing: 0,
  },

  Body1_Medium_16pt: {
    fontFamily: "Outfit Medium",
    fontSize: 16,
    lineHeight: (140 * 16) / 100,
    letterSpacing: 0,
  },
  Body2_Regular_16pt: {
    fontFamily: "Outfit Regular",
    fontWeight: "400",
    fontSize: 16,
    lineHeight: (140 * 16) / 100,
    letterSpacing: 0,
  },
  Body3_Bold_14pt: {
    fontFamily: "Outfit Bold",
    fontWeight: "700",
    fontSize: 14,
    lineHeight: (140 * 14) / 100,
    letterSpacing: 0,
  },
  Body4_Regular_14pt: {
    fontFamily: "Outfit Regular",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: (140 * 14) / 100,
    letterSpacing: 0,
  },

  Caption1_Regular_12pt: {
    fontFamily: "Outfit Regular",
    fontWeight: "400",
    fontSize: 12,
    lineHeight: (140 * 12) / 100,
    letterSpacing: 0,
  },
};
