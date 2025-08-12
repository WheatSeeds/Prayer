import PrayerDetailsScreen from "@entities/prayer/prayer-details/ui/prayer-details-screen";
import { RouteProp } from "@react-navigation/native";
import { MyDeskStackParamList } from "@shared/lib/routing/main-stack/types/types";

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
