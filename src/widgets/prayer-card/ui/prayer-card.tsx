import React from "react";
import { Text, View } from "react-native";

import { COLORS } from "../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../shared/assets/styles/typography.ts";
import { styles } from "./styles.ts";

type PrayerCardProps = {
  title: string;
  completesCount: number;
  subscribersCount: number;
};

const PrayerCard = ({
  title,
  completesCount,
  subscribersCount,
}: PrayerCardProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.indicator} />
      <View style={styles.content}>
        <Text
          style={[
            { color: COLORS.GRAYSCALE_800 },
            TYPOGRAPHY.Headline2_Medium_18pt,
          ]}
        >
          {title}
        </Text>
        <View style={styles.counters}>
          <Text
            style={[
              { color: COLORS.GRAYSCALE_700 },
              TYPOGRAPHY.Body4_Regular_14pt,
            ]}
          >
            Members{" "}
            <Text
              style={[
                { color: COLORS.GRAYSCALE_800 },
                TYPOGRAPHY.Body3_Bold_14pt,
              ]}
            >
              {subscribersCount > 99 ? "99+" : subscribersCount}
            </Text>
          </Text>
          <Text
            style={[
              { color: COLORS.GRAYSCALE_700 },
              TYPOGRAPHY.Body4_Regular_14pt,
            ]}
          >
            Complete{" "}
            <Text
              style={[
                { color: COLORS.GRAYSCALE_800 },
                TYPOGRAPHY.Body3_Bold_14pt,
              ]}
            >
              {completesCount > 999 ? "999+" : completesCount}
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
};

export default PrayerCard;
