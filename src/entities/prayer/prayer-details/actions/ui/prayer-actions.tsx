import DoPrayerButton from "@features/prayer/do-prayer/ui/do-prayer-button";
import { SubscribeButton } from "@features/prayer/subscribe-prayer/ui/subscribe-button";
import React from "react";
import { View } from "react-native";

import { styles } from "./styles";

type Props = {
  prayerId: number;
  refetch: () => void;
  lastPrayerTime: string;
};

export const PrayerActions = ({ prayerId, refetch, lastPrayerTime }: Props) => {
  return (
    <View style={styles.buttonContainer}>
      <DoPrayerButton
        prayerId={prayerId}
        refetch={refetch}
        lastPrayerTime={lastPrayerTime}
      />
      <SubscribeButton prayerId={prayerId} />
    </View>
  );
};
