import { RouteProp } from "@react-navigation/native";
import React from "react";

import PrayerDetailsScreen from "../../../entities/prayer/prayer-details/ui/prayer-details-screen.tsx";
import { FollowedStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";

type FollowedPrayerDetailsScreenRouteProp = RouteProp<
  FollowedStackParamList,
  "FollowedPrayerDetailsScreen"
>;

type Props = {
  route: FollowedPrayerDetailsScreenRouteProp;
};

export const FollowedPrayerDetailsScreen = ({ route }: Props) => {
  const { prayerId } = route.params;
  return <PrayerDetailsScreen prayerId={prayerId} />;
};
