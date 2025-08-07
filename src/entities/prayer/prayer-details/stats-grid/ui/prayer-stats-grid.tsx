import React from "react";
import { Text, View } from "react-native";

import { TYPOGRAPHY } from "../../../../../shared/assets/styles/typography.ts";
import { formatDate } from "../../../../../shared/utils/format-date.ts";
import { styles } from "./styles.ts";

type Props = {
  prayerData: {
    createdAt: string;
    completesCount: number;
    otherPrayCount: number;
    myPrayCount: number;
  };
};

export const PrayerStatsGrid = ({ prayerData }: Props) => {
  const gridData = [
    { id: 1, value: formatDate(prayerData.createdAt), label: "Date" },
    { id: 2, value: prayerData.completesCount, label: "Total prayers" },
    { id: 3, value: prayerData.otherPrayCount, label: "Other prayers" },
    { id: 4, value: prayerData.myPrayCount, label: "My prayers" },
  ];

  return (
    <View style={styles.gridContainer}>
      {gridData.map((item) => (
        <View key={item.id} style={styles.block}>
          <Text style={TYPOGRAPHY.Headline3_Regular_18pt}>{item.label}</Text>
          <Text style={TYPOGRAPHY.Headline1_SemiBold_20pt}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
};
