import DoPrayerButton from "@features/prayer/do-prayer/ui/do-prayer-button";
import { SubscribeButton } from "@features/prayer/subscribe-prayer/ui/subscribe-button";
import React from "react";
import { View } from "react-native";

import { styles } from "./styles";

type Props = {
  prayerId: number;
  lastPrayerTime: string;
};

export const PrayerActions = ({ prayerId, lastPrayerTime }: Props) => {
  return (
    <View style={styles.buttonContainer}>
      <DoPrayerButton prayerId={prayerId} lastPrayerTime={lastPrayerTime} />
      <SubscribeButton prayerId={prayerId} />
    </View>
  );
};
