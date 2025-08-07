import { RouteProp } from "@react-navigation/native";

import PrayerDetailsScreen from "../../../entities/prayer/prayer-details/ui/prayer-details-screen.tsx";
import { MyDeskStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";

type MyDeskPrayerDetailsScreenRouteProp = RouteProp<
  MyDeskStackParamList,
  "MyDeskPrayerDetailsScreen"
>;

type Props = {
  route: MyDeskPrayerDetailsScreenRouteProp;
};

export const MyDeskPrayerDetailsScreen = ({ route }: Props) => {
  const { prayerId } = route.params;
  return <PrayerDetailsScreen prayerId={prayerId} />;
};
