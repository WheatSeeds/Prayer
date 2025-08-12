import PrayerDetailsScreen from "@entities/prayer/prayer-details/ui/prayer-details-screen";
import { RouteProp } from "@react-navigation/native";
import { FollowedStackParamList } from "@shared/lib/routing/main-stack/types/types";
import React from "react";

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
