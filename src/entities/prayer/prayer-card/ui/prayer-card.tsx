import React from "react";
import { Pressable, Text, View } from "react-native";

import { COLORS } from "../../../../shared/assets/styles/colors.ts";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography.ts";
import { getIndicatorColor } from "../../../../shared/utils/get-indicator-color.ts";
import { useGetPrayerByIdQuery } from "../../api/api.ts";
import { styles } from "./styles.ts";

type PrayerCardProps = {
  prayerId: number;
  onPress?: () => void;
};

const PrayerCard = ({ prayerId, onPress }: PrayerCardProps) => {
  const { data: prayer } = useGetPrayerByIdQuery(prayerId);
  if (!prayer) return null;
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View
        style={[
          styles.indicator,
          {
            backgroundColor: getIndicatorColor(
              prayer?.lastPrayerEvent?.createdAt,
            ),
          },
        ]}
      />
      <View style={styles.content}>
        <Text
          style={[
            { color: COLORS.GRAYSCALE_800 },
            TYPOGRAPHY.Headline2_Medium_18pt,
          ]}
        >
          {prayer.title}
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
              {prayer.subscribersCount > 99 ? "99+" : prayer.subscribersCount}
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
              {prayer.completesCount > 999 ? "999+" : prayer.completesCount}
            </Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default PrayerCard;
