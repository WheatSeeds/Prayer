import React from "react";
import { Text } from "react-native";

import { COLORS } from "../../../../assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../assets/styles/typography.ts";

type TabLabelProps = {
  label: string;
  focused: boolean;
};
export const TabLabel = ({ label, focused }: TabLabelProps) => (
  <Text
    style={{
      ...TYPOGRAPHY.Caption1_Regular_12pt,
      color: focused ? COLORS.GRAYSCALE_800 : COLORS.GRAYSCALE_600,
    }}
  >
    {label}
  </Text>
);
