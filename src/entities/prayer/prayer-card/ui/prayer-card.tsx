import React from "react";
import { Pressable, Text, View } from "react-native";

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
        <Text style={styles.title}>{prayer.title}</Text>

        <View style={styles.counters}>
          <Text style={styles.counterLabel}>
            Members{" "}
            <Text style={styles.counterValue}>
              {prayer.subscribersCount > 99 ? "99+" : prayer.subscribersCount}
            </Text>
          </Text>

          <Text style={styles.counterLabel}>
            Complete{" "}
            <Text style={styles.counterValue}>
              {prayer.completesCount > 999 ? "999+" : prayer.completesCount}
            </Text>
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default PrayerCard;
