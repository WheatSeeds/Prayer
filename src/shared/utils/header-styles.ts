import { StackNavigationOptions } from "@react-navigation/stack";
import { StyleSheet } from "react-native";

import { COLORS } from "../assets/styles/colors";
import { TYPOGRAPHY } from "../assets/styles/typography";

export const mainHeaderStyles = {
  headerTitleStyle: {
    color: COLORS.GRAYSCALE_800,
    ...TYPOGRAPHY.Title2_SemiBold_28pt,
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
    backgroundColor: COLORS.GRAYSCALE_200,
  },
};

export const secondaryHeaderStyles: StackNavigationOptions = {
  headerTitleStyle: {
    color: COLORS.GRAYSCALE_800,
    ...TYPOGRAPHY.Headline1_Semibold_20pt,
  },
  headerTitleAlign: "center",
  headerStyle: {
    width: "100%" as const,
    paddingBottom: 24,
    paddingTop: 12,
    elevation: 0,
    shadowColor: "transparent",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    backgroundColor: COLORS.GRAYSCALE_200,
  },
};

export const headerStyles = StyleSheet.create({
  rightContent: {
    width: 40,
  },
});
