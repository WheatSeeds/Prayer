import { RouteProp } from "@react-navigation/native";

import PrayerDetailsScreen from "../../../entities/prayer/prayer-details/ui/prayer-details-screen.tsx";
import { UsersStackParamList } from "../../../shared/lib/routing/main-stack/types/types.ts";

type UsersPrayerDetailsScreenRouteProp = RouteProp<
  UsersStackParamList,
  "UsersPrayerDetailsScreen"
>;

type Props = {
  route: UsersPrayerDetailsScreenRouteProp;
};

export const UsersPrayerDetailsScreen = ({ route }: Props) => {
  const { prayerId } = route.params;
  return <PrayerDetailsScreen prayerId={prayerId} />;
};
