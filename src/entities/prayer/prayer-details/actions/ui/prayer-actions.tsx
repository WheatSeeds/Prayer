import React from "react";
import { View } from "react-native";

import DoPrayerButton from "../../../../../features/prayer/do-prayer/ui/do-prayer-button.tsx";
import { SubscribeButton } from "../../../../../features/prayer/subscribe-prayer/ui/subscribe-button.tsx";
import { styles } from "./styles.ts";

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
